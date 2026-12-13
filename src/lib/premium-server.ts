/**
 * NOTE: Only import this module from server code ("use server" actions / flows).
 *
 * Server-side premium verification.
 *
 * Premium access is granted via a Firebase Auth custom claim: `{ premium: true }`.
 * Custom claims can only be set with admin credentials (Firebase Admin SDK / Cloud
 * Function / Stripe webhook), so users cannot grant themselves premium.
 *
 * We validate the caller's Firebase ID token by calling the Identity Toolkit
 * `accounts:lookup` endpoint, which rejects invalid/expired tokens and returns the
 * user's `customAttributes` (their custom claims as a JSON string).
 */
export async function isPremiumIdToken(idToken: string | undefined | null): Promise<boolean> {
  if (!idToken) return false;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) return false;

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
        cache: "no-store",
      }
    );
    if (!res.ok) return false;
    const data = (await res.json()) as {
      users?: { customAttributes?: string }[];
    };
    const raw = data.users?.[0]?.customAttributes;
    if (!raw) return false;
    const claims = JSON.parse(raw) as { premium?: boolean };
    return claims.premium === true;
  } catch (err) {
    console.error("[HIKMA PREMIUM] Verification failed:", err);
    return false;
  }
}

export async function assertPremium(idToken: string | undefined | null): Promise<void> {
  const ok = await isPremiumIdToken(idToken);
  if (!ok) {
    throw new Error("PREMIUM_REQUIRED");
  }
}
