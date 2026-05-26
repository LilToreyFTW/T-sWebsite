import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const OWNER_SESSION_COOKIE = "torey_owner_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

type OwnerSessionPayload = {
  email: string;
  exp: number;
};

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || "development-owner-session-secret-change-before-production";
}

function base64UrlEncode(value: string) {
  return Buffer.from(value).toString("base64url");
}

function signPayload(payload: string) {
  return createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");
}

function createSessionToken(email: string) {
  const payload: OwnerSessionPayload = {
    email,
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000
  };
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  return `${encodedPayload}.${signPayload(encodedPayload)}`;
}

function verifySessionToken(token?: string): OwnerSessionPayload | null {
  if (!token) {
    return null;
  }

  const [encodedPayload, signature] = token.split(".");
  if (!encodedPayload || !signature) {
    return null;
  }

  const expectedSignature = signPayload(encodedPayload);
  const actual = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);

  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as OwnerSessionPayload;
    if (!payload.email || payload.exp < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function isOwnerAuthenticated() {
  const cookieStore = await cookies();
  return Boolean(verifySessionToken(cookieStore.get(OWNER_SESSION_COOKIE)?.value));
}

export async function getOwnerSession() {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(OWNER_SESSION_COOKIE)?.value);
}

export async function setOwnerSession(email: string) {
  const cookieStore = await cookies();
  cookieStore.set(OWNER_SESSION_COOKIE, createSessionToken(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS
  });
}

export async function clearOwnerSession() {
  const cookieStore = await cookies();
  cookieStore.set(OWNER_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0
  });
}

export function validateOwnerCredentials(email: string, password: string) {
  const ownerEmail = process.env.OWNER_EMAIL;
  const ownerPassword = process.env.OWNER_ADMIN_PASSWORD;

  if (!ownerEmail || !ownerPassword) {
    return false;
  }

  return email.trim().toLowerCase() === ownerEmail.trim().toLowerCase() && password === ownerPassword;
}

export function getOwnerLoginSecurityNote() {
  return "Replace basic owner password auth with Clerk/Auth.js/Supabase Auth before scaling. Enable 2FA on Stripe and GitHub. Do not share Stripe secret keys, do not commit .env files, and keep webhook secrets private.";
}
