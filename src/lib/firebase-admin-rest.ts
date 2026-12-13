import crypto from "crypto";

interface ServiceAccount {
  client_email: string;
  private_key: string;
  project_id: string;
}

function parseServiceAccount(): ServiceAccount {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!raw) {
    throw new Error("FIREBASE_SERVICE_ACCOUNT_KEY is not configured.");
  }
  return JSON.parse(raw) as ServiceAccount;
}

/**
 * Generates a short-lived Google OAuth2 access token from FIREBASE_SERVICE_ACCOUNT_KEY.
 */
export async function getServiceAccountAccessToken(
  scope = "https://www.googleapis.com/auth/identitytoolkit"
): Promise<{ accessToken: string; projectId: string }> {
  const sa = parseServiceAccount();
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(
    JSON.stringify({ alg: "RS256", typ: "JWT" })
  ).toString("base64url");
  const claim = Buffer.from(
    JSON.stringify({
      iss: sa.client_email,
      scope,
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  ).toString("base64url");

  const sign = crypto.createSign("RSA-SHA256");
  sign.update(`${header}.${claim}`);
  const signature = sign.sign(sa.private_key, "base64url");
  const assertion = `${header}.${claim}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  if (!tokenRes.ok) {
    throw new Error(`Service account token error: ${await tokenRes.text()}`);
  }
  const data = (await tokenRes.json()) as { access_token: string };
  return { accessToken: data.access_token, projectId: sa.project_id };
}

/**
 * Verifies a client Firebase ID token and returns the user's UID and email.
 */
export async function verifyFirebaseIdToken(
  idToken: string
): Promise<{ uid: string; email?: string } | null> {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey || !idToken) return null;

  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
      cache: "no-store",
    }
  );
  if (!res.ok) return null;
  const data = (await res.json()) as {
    users?: { localId: string; email?: string }[];
  };
  const u = data.users?.[0];
  if (!u?.localId) return null;
  return { uid: u.localId, email: u.email };
}

/**
 * Sets the `{ premium: boolean }` custom claim on a Firebase Auth user.
 */
export async function setUserPremiumClaim(
  uid: string,
  premium: boolean
): Promise<void> {
  const { accessToken, projectId } = await getServiceAccountAccessToken(
    "https://www.googleapis.com/auth/identitytoolkit"
  );

  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/projects/${projectId}/accounts:update`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        localId: uid,
        customAttributes: JSON.stringify({ premium }),
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to set custom claim: ${await res.text()}`);
  }
}
