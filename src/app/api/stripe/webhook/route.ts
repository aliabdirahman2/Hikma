import { NextResponse } from "next/server";
import crypto from "crypto";
import { setUserPremiumClaim } from "@/lib/firebase-admin-rest";

function verifyStripeSignature(
  payload: string,
  sigHeader: string,
  secret: string
): boolean {
  const parts = sigHeader.split(",").reduce<Record<string, string[]>>((acc, part) => {
    const [k, v] = part.split("=");
    if (k && v) {
      acc[k] = acc[k] || [];
      acc[k].push(v);
    }
    return acc;
  }, {});

  const timestamp = parts.t?.[0];
  const signatures = parts.v1 || [];
  if (!timestamp || signatures.length === 0) return false;

  // Reject events older than 5 minutes
  const ageSeconds = Math.floor(Date.now() / 1000) - Number(timestamp);
  if (Number.isNaN(ageSeconds) || Math.abs(ageSeconds) > 300) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${payload}`, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "hex");
  return signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, "hex");
    return (
      sigBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(sigBuf, expectedBuf)
    );
  });
}

export async function POST(req: Request) {
  try {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      return NextResponse.json(
        { error: "STRIPE_WEBHOOK_SECRET not configured." },
        { status: 503 }
      );
    }

    const sig = req.headers.get("stripe-signature") || "";
    const rawBody = await req.text();

    if (!verifyStripeSignature(rawBody, sig, webhookSecret)) {
      return NextResponse.json(
        { error: "Invalid Stripe signature." },
        { status: 400 }
      );
    }

    const event = JSON.parse(rawBody) as {
      type: string;
      data: {
        object: {
          client_reference_id?: string | null;
          metadata?: { firebaseUid?: string };
        };
      };
    };

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const uid =
        session.client_reference_id || session.metadata?.firebaseUid;
      if (uid) {
        await setUserPremiumClaim(uid, true);
        console.log(`[STRIPE WEBHOOK] Enabled premium for uid=${uid}`);
      }
    } else if (event.type === "customer.subscription.deleted") {
      const sub = event.data.object;
      const uid = sub.metadata?.firebaseUid;
      if (uid) {
        await setUserPremiumClaim(uid, false);
        console.log(`[STRIPE WEBHOOK] Revoked premium for uid=${uid}`);
      }
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("[STRIPE WEBHOOK] Error:", err);
    return NextResponse.json(
      { error: err.message || "Webhook handler error." },
      { status: 500 }
    );
  }
}
