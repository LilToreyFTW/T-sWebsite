import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { InfoNotice } from "@/components/InfoNotice";
import { PageHeader } from "@/components/PageHeader";
import { QuotePaymentForm } from "@/components/QuotePaymentForm";
import { SectionWrapper } from "@/components/SectionWrapper";
import { verifyQuoteToken } from "@/lib/quote-token";

export const metadata: Metadata = {
  title: "Pay a Custom Quote",
  description: "Pay a custom website or server build quote securely through Stripe."
};

export default async function QuotePayPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const params = await searchParams;
  const quote = verifyQuoteToken(params.token);

  return (
    <>
      <PageHeader
        eyebrow="Custom quote"
        title="Pay a Custom Quote"
        description="Use a secure quote link from Torey Hancock to pay an approved custom website or server build quote through Stripe."
      />
      <SectionWrapper>
        {quote && params.token ? (
          <QuotePaymentForm token={params.token} quote={quote} />
        ) : (
          <div className="mx-auto max-w-3xl">
            <InfoNotice title="Quote payment links are protected" variant="warning">
              <p>
                Custom quote payments require a signed quote token created by the owner. If no database or secure
                quote generator is configured, Torey can manually create Stripe payment links in the Stripe
                Dashboard and send them to customers.
              </p>
            </InfoNotice>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/request">Request Quote</ButtonLink>
              <ButtonLink href="/pay" variant="secondary">Pay for Services</ButtonLink>
            </div>
          </div>
        )}
      </SectionWrapper>
    </>
  );
}
