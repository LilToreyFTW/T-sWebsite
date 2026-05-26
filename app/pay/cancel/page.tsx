import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Payment Canceled",
  description: "No payment was completed."
};

export default function PaymentCancelPage() {
  return (
    <>
      <PageHeader
        eyebrow="Stripe payment"
        title="Payment Canceled"
        description="No payment was completed. You can return to the payment page or request a quote."
      />
      <SectionWrapper>
        <div className="mx-auto max-w-3xl rounded-lg border border-amber/25 bg-amber/10 p-6 shadow-glow sm:p-8">
          <h2 className="text-2xl font-black text-white">Checkout was not completed.</h2>
          <p className="mt-3 text-sm leading-7 text-silver">
            If you still want to move forward, return to the payment page or submit a project request so Torey can
            review the scope.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/pay">Return to Payment Page</ButtonLink>
            <ButtonLink href="/request" variant="secondary">Request Website</ButtonLink>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
