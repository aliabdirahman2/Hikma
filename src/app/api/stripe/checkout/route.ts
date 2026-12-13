import { NextResponse } from "next/server";
import { verifyFirebaseIdToken } from "@/lib/firebase-admin-rest";

export async function POST(req: Request) {
  try {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    const priceId = process.env.STRIPE_PRICE_ID;

    if (!secretKey || !priceId) {
      return NextResponse.json(
        {
          error:
            "Stripe is not configured yet. Add STRIPE_SECRET_KEY and STRIPE_PRICE_ID to your environment.",
        },
        { status: 503 }
      );
    }

    const authHeader = req.headers.get("authorization") || "";
    const idToken = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : "";
    const user = await verifyFirebaseIdToken(idToken);
    if (!user) {
      return NextResponse.json(
        { error: "Please sign in before upgrading to Premium." },
        { status: 401 }
      );
    }

    const origin =
      req.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000";

    const mode =
      process.env.STRIPE_CHECKOUT_MODE === "payment"
        ? "payment"
        : "subscription";

    const params = new URLSearchParams({
      mode,
      "line_items[0][price]": priceId,
      "line_items[0][quantity]": "1",
      client_reference_id: user.uid,
      "metadata[firebaseUid]": user.uid,
      success_url: `${origin}/dashboard?upgraded=true`,
      cancel_url: `${origin}/decision-alchemy?canceled=true`,
    });

    if (user.email) {
      params.set("customer_email", user.email);
    }
    if (process.env.STRIPE_AUTOMATIC_TAX !== "false") {
      params.set("automatic_tax[enabled]", "true");
      params.set("billing_address_collection", "auto");
    }
    if (mode === "subscription") {
      params.set("subscription_data[metadata][firebaseUid]", user.uid);
    }

    const stripeRes = await fetch(
      "https://api.stripe.com/v1/checkout/sessions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      }
    );

    const session = (await stripeRes.json()) as {
      url?: string;
      error?: { message?: string };
    };

    if (!stripeRes.ok || !session.url) {
      throw new Error(
        session.error?.message || "Failed to create Stripe Checkout session."
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("[STRIPE CHECKOUT] Error:", err);
    return NextResponse.json(
      { error: err.message || "Checkout failed." },
      { status: 500 }
    );
  }
}
