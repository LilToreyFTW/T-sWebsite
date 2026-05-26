import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/payment-utils";
import { getStripeClient } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { customerId?: string } | null;
  const customerId = body?.customerId?.trim();

  if (!customerId) {
    return NextResponse.json(
      { error: "Customer portal access will be available after customer accounts are connected." },
      { status: 400 }
    );
  }

  const stripe = getStripeClient();

  if (!stripe) {
    return NextResponse.json({ error: "Stripe is not configured yet." }, { status: 503 });
  }

  const portalSession = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${getSiteUrl()}/billing`
  });

  return NextResponse.json({ url: portalSession.url });
}
