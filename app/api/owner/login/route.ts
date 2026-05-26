import { NextResponse } from "next/server";
import { setOwnerSession, validateOwnerCredentials } from "@/lib/owner-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: string; password?: string } | null;
  const email = String(body?.email || "");
  const password = String(body?.password || "");

  if (!validateOwnerCredentials(email, password)) {
    return NextResponse.json({ error: "Invalid owner login credentials." }, { status: 401 });
  }

  await setOwnerSession(email);
  return NextResponse.json({ ok: true });
}
