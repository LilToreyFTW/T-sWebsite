import type { Metadata } from "next";
import { CreditCard, ShieldCheck } from "lucide-react";
import { InfoNotice } from "@/components/InfoNotice";
import { PageHeader } from "@/components/PageHeader";
import { PaymentOptions } from "@/components/PaymentOptions";
import { SectionWrapper } from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Pay for Website & Server Build Services",
  description: "Choose a service payment option and complete checkout securely through Stripe."
};

export default function PayPage() {
  return (
    <>
      <PageHeader
        eyebrow="Secure payments"
        title="Pay for Website & Server Build Services"
        description="Choose a service payment option and complete checkout securely through Stripe."
        actions={[
          { label: "Request a Quote", href: "/request", variant: "secondary" },
          { label: "Pricing & Goals", href: "/pricing-goals", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="mb-8 grid gap-5 lg:grid-cols-2">
          <InfoNotice title="Secure Payment Access" variant="success">
            <p>
              Customers can pay deposits, hourly work, or project invoices through Stripe. Owner payment records are
              private and only accessible through Torey Hancock&apos;s owner dashboard.
            </p>
          </InfoNotice>
          <InfoNotice title="Stripe checkout" variant="info">
            <p>
              Payments are processed securely through Stripe. Torey Hancock can review completed project payments
              from the owner dashboard.
            </p>
          </InfoNotice>
        </div>
        <PaymentOptions />
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <CreditCard className="h-7 w-7 text-electric" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-black text-white">No raw card storage</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              This site does not store card numbers or process raw card data. Stripe Checkout handles the payment
              page and card collection.
            </p>
          </article>
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <ShieldCheck className="h-7 w-7 text-volt" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-black text-white">Review before paying</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Customers should review the service description, quote, and project agreement before paying. Custom
              project work should be quoted before payment starts.
            </p>
          </article>
        </div>
      </SectionWrapper>
    </>
  );
}
