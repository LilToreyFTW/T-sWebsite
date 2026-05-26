import { NextResponse } from "next/server";
import { getPaymentService, getSiteUrl } from "@/lib/payment-utils";
import { getStripeClient } from "@/lib/stripe";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";

type CheckoutRequest = {
  serviceId?: string;
  quantity?: number;
  customerEmail?: string;
  customerName?: string;
  projectName?: string;
};

export async function POST(request: Request) {
  const stripe = getStripeClient();

  if (!stripe) {
    return NextResponse.json({ error: "Stripe is not configured yet." }, { status: 503 });
  }

  let body: CheckoutRequest;
  try {
    body = (await request.json()) as CheckoutRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const service = getPaymentService(String(body.serviceId || ""));
  if (!service) {
    return NextResponse.json({ error: "Unknown service." }, { status: 400 });
  }

  if (typeof service.amountCents !== "number") {
    return NextResponse.json({ error: "This service requires a custom quote before payment." }, { status: 400 });
  }

  const quantity = service.type === "hourly" ? Number(body.quantity || 1) : 1;
  const allowedQuantities = "allowedQuantities" in service ? service.allowedQuantities : undefined;
  if (service.type === "hourly" && (!allowedQuantities?.includes(quantity) || quantity < 1)) {
    return NextResponse.json({ error: "Invalid hour quantity." }, { status: 400 });
  }

  const customerEmail = String(body.customerEmail || "").trim();
  const customerName = String(body.customerName || "").trim();
  const projectName = String(body.projectName || "").trim();

  if (!customerEmail || !/^\S+@\S+\.\S+$/.test(customerEmail)) {
    return NextResponse.json({ error: "A valid customer email is required." }, { status: 400 });
  }

  if (!customerName || !projectName) {
    return NextResponse.json({ error: "Customer name and project name are required." }, { status: 400 });
  }

  const siteUrl = getSiteUrl();
  const checkoutMode = service.mode as "payment" | "subscription";
  const isSubscription = checkoutMode === "subscription";

  const session = await stripe.checkout.sessions.create({
    mode: checkoutMode,
    customer_email: customerEmail,
    line_items: [
      {
        quantity,
        price_data: {
          currency: siteConfig.paymentConfig.currency,
          unit_amount: service.amountCents,
          product_data: {
            name: service.name,
            description: service.description
          },
          ...(isSubscription
            ? {
                recurring: {
                  interval: "month" as const
                }
              }
            : {})
        }
      }
    ],
    metadata: {
      customerName,
      customerEmail,
      projectName,
      serviceId: service.id,
      serviceName: service.name,
      source: "torey-web-server-builds"
    },
    success_url: `${siteUrl}/pay/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/pay/cancel`
  });

  return NextResponse.json({ url: session.url });
}
