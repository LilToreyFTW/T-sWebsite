import { siteConfig } from "@/lib/site-config";

export type PaymentService = (typeof siteConfig.paymentConfig.services)[number];

export function formatCurrency(amountCents: number | null | undefined, currency = siteConfig.paymentConfig.currency) {
  if (typeof amountCents !== "number") {
    return "Quote required";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase()
  }).format(amountCents / 100);
}

export function getPaymentService(serviceId: string) {
  return siteConfig.paymentConfig.services.find((service) => service.id === serviceId);
}

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}
