import { NextResponse } from "next/server";
import crypto from "crypto";

/**
 * Generates a short-lived Google OAuth2 access token from a Firebase Service Account
 * JSON (used to request a password-reset oobLink without triggering Firebase's default email).
 */
async function getServiceAccountAccessToken(saJson: string): Promise<string> {
  const sa = JSON.parse(saJson) as {
    client_email: string;
    private_key: string;
    project_id: string;
  };
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(
    JSON.stringify({ alg: "RS256", typ: "JWT" })
  ).toString("base64url");
  const claim = Buffer.from(
    JSON.stringify({
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/identitytoolkit",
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
  return data.access_token;
}

/**
 * Exchanges Gmail OAuth2 refresh token for a fresh Gmail API access token.
 */
async function getGmailAccessToken(): Promise<string> {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GMAIL_CLIENT_ID!,
      client_secret: process.env.GMAIL_CLIENT_SECRET!,
      refresh_token: process.env.GMAIL_REFRESH_TOKEN!,
      grant_type: "refresh_token",
    }),
  });
  if (!res.ok) {
    throw new Error(`Gmail OAuth token error: ${await res.text()}`);
  }
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

export async function POST(req: Request) {
  try {
    const { email } = (await req.json()) as { email?: string };
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const hasGmailConfig =
      Boolean(process.env.GMAIL_CLIENT_ID) &&
      Boolean(process.env.GMAIL_CLIENT_SECRET) &&
      Boolean(process.env.GMAIL_REFRESH_TOKEN) &&
      Boolean(process.env.GMAIL_SENDER_EMAIL) &&
      Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);

    if (!hasGmailConfig) {
      // Fallback signal so the client uses Firebase Auth's built-in sendPasswordResetEmail
      return NextResponse.json({ fallbackToFirebaseClient: true });
    }

    const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY!) as {
      project_id: string;
    };
    const adminToken = await getServiceAccountAccessToken(
      process.env.FIREBASE_SERVICE_ACCOUNT_KEY!
    );

    // Generate the password-reset link via Identity Toolkit Admin endpoint
    const oobRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/projects/${sa.project_id}/accounts:sendOobCode`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          requestType: "PASSWORD_RESET",
          email,
          returnOobLink: true,
        }),
      }
    );

    if (!oobRes.ok) {
      const errText = await oobRes.text();
      console.error("[GMAIL RESET] OOB link error:", errText);
      // Do not leak whether an account exists
      return NextResponse.json({ sentVia: "gmail-api" });
    }

    const { oobLink } = (await oobRes.json()) as { oobLink?: string };
    if (!oobLink) {
      return NextResponse.json({ sentVia: "gmail-api" });
    }

    // Send branded reset email via Gmail REST API
    const gmailToken = await getGmailAccessToken();
    const sender = process.env.GMAIL_SENDER_EMAIL!;
    const subject = "Reset Your SeekHikma Password";
    const htmlBody = `
      <div style="font-family: Georgia, serif; background:#120F1D; color:#F5EFE6; padding:32px; border-radius:12px; max-width:520px; margin:auto;">
        <h2 style="color:#E7C182; margin-top:0;">SeekHikma</h2>
        <p style="font-family: sans-serif; font-size:15px; line-height:1.6;">
          We received a request to reset the password for your SeekHikma account (<strong>${email}</strong>).
        </p>
        <p style="margin:24px 0;">
          <a href="${oobLink}" style="background:#E7C182; color:#120F1D; text-decoration:none; padding:12px 22px; border-radius:6px; font-family:sans-serif; font-weight:600; display:inline-block;">
            Reset Password
          </a>
        </p>
        <p style="font-family: sans-serif; font-size:12px; color:#B8AEA0;">
          If you didn't request this, you can safely ignore this email.
        </p>
      </div>
    `;

    const rawMessage = [
      `From: SeekHikma <${sender}>`,
      `To: ${email}`,
      `Subject: ${subject}`,
      "MIME-Version: 1.0",
      'Content-Type: text/html; charset="UTF-8"',
      "",
      htmlBody,
    ].join("\r\n");

    const encodedMessage = Buffer.from(rawMessage).toString("base64url");

    const gmailRes = await fetch(
      "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${gmailToken}`,
        },
        body: JSON.stringify({ raw: encodedMessage }),
      }
    );

    if (!gmailRes.ok) {
      throw new Error(`Gmail send failed: ${await gmailRes.text()}`);
    }

    return NextResponse.json({ sentVia: "gmail-api" });
  } catch (err: any) {
    console.error("[GMAIL RESET] Error:", err);
    return NextResponse.json(
      { error: "Could not send password reset email. Please try again." },
      { status: 500 }
    );
  }
}
