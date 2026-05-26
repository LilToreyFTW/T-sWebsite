import type { Metadata } from "next";
import { BillingPortalButton } from "@/components/BillingPortalButton";
import { InfoNotice } from "@/components/InfoNotice";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Billing",
  description: "Stripe billing portal information for website service customers."
};

export default function BillingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Billing"
        title="Customer Billing"
        description="Customers can manage billing through Stripe when a customer portal is enabled."
        actions={[{ label: "Pay for Services", href: "/pay" }, { label: "Request Website", href: "/request", variant: "secondary" }]}
      />
      <SectionWrapper>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <InfoNotice title="Stripe customer portal" variant="info">
              <p>
                The customer portal can allow customers to view invoices, update payment methods, and manage
                subscriptions after customer accounts are connected.
              </p>
            </InfoNotice>
            <InfoNotice title="Portal not always available" variant="warning">
              <p>
                Billing portal access will be available after customer accounts are connected and a Stripe customer
                ID is available.
              </p>
            </InfoNotice>
          </div>
          <BillingPortalButton />
        </div>
      </SectionWrapper>
    </>
  );
}
