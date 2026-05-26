import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

export type QuoteTokenPayload = {
  quoteId: string;
  customerName: string;
  customerEmail: string;
  projectName: string;
  quoteDescription: string;
  amountCents: number;
  currency: string;
  expiresAt: string;
  status: "open" | "paid" | "expired" | "canceled";
};

function getQuoteSecret() {
  return process.env.ADMIN_SESSION_SECRET;
}

function signQuotePayload(payload: string) {
  const secret = getQuoteSecret();
  if (!secret) {
    return null;
  }
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function verifyQuoteToken(token?: string | null) {
  if (!token) {
    return null;
  }

  const [encodedPayload, signature] = token.split(".");
  if (!encodedPayload || !signature) {
    return null;
  }

  const expectedSignature = signQuotePayload(encodedPayload);
  if (!expectedSignature) {
    return null;
  }

  const actual = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as QuoteTokenPayload;
    if (payload.status !== "open" || new Date(payload.expiresAt).getTime() < Date.now()) {
      return null;
    }
    if (!payload.quoteId || !payload.customerEmail || !payload.projectName || payload.amountCents < 50) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
