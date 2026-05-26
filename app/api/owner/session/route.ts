import { NextResponse } from "next/server";
import { getOwnerSession } from "@/lib/owner-auth";

export const runtime = "nodejs";

export async function GET() {
  const session = await getOwnerSession();
  return NextResponse.json({ authenticated: Boolean(session), email: session?.email || null });
}
