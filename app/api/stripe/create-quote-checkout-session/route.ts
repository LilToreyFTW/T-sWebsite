import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/payment-utils";
import { verifyQuoteToken } from "@/lib/quote-token";
import { siteConfig } from "@/lib/site-config";
import { getStripeClient } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const stripe = getStripeClient();

  if (!stripe) {
    return NextResponse.json({ error: "Stripe is not configured yet." }, { status: 503 });
  }

  const body = (await request.json().catch(() => null)) as { token?: string } | null;
  const quote = verifyQuoteToken(body?.token);

  if (!quote) {
    return NextResponse.json(
      {
        error:
          "This quote link is missing, expired, invalid, or custom quote payments are not configured with ADMIN_SESSION_SECRET."
      },
      { status: 400 }
    );
  }

  const siteUrl = getSiteUrl();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: quote.customerEmail,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: quote.currency || siteConfig.paymentConfig.currency,
          unit_amount: quote.amountCents,
          product_data: {
            name: `Custom Quote: ${quote.projectName}`,
            description: quote.quoteDescription
          }
        }
      }
    ],
    metadata: {
      quoteId: quote.quoteId,
      customerName: quote.customerName,
      customerEmail: quote.customerEmail,
      projectName: quote.projectName,
      serviceId: "custom-quote",
      serviceName: "Custom Quote Payment",
      source: "torey-web-server-builds"
    },
    success_url: `${siteUrl}/pay/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/pay/cancel`
  });

  return NextResponse.json({ url: session.url });
}
