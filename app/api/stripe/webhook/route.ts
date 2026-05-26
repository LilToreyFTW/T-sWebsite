import { NextResponse } from "next/server";
import Stripe from "stripe";
import { recordStripeCheckoutSession } from "@/lib/payment-store";
import { getStripeClient } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const stripe = getStripeClient();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return NextResponse.json({ error: "Stripe webhook is not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
  }

  const rawBody = await request.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid Stripe webhook signature." }, { status: 400 });
  }

  // Stripe webhooks are the payment source of truth. Do not fulfill work from the redirect success page alone.
  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      await recordStripeCheckoutSession();
      console.log("Stripe checkout completed", {
        id: session.id,
        paymentStatus: session.payment_status,
        serviceId: session.metadata?.serviceId
      });
      break;
    }
    case "checkout.session.expired":
    case "payment_intent.succeeded":
    case "invoice.payment_succeeded":
    case "customer.subscription.deleted":
      console.log("Stripe webhook received", event.type);
      break;
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
