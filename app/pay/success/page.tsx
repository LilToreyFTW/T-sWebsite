import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Payment Successful",
  description: "Your payment was completed through Stripe."
};

export default async function PaymentSuccessPage({
  searchParams
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <PageHeader
        eyebrow="Stripe payment"
        title="Payment Successful"
        description="Your payment was completed through Stripe. Torey Hancock will review the project details and contact you about the next steps."
      />
      <SectionWrapper>
        <div className="mx-auto max-w-3xl rounded-lg border border-volt/25 bg-volt/10 p-6 shadow-glow sm:p-8">
          <CheckCircle2 className="h-9 w-9 text-volt" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-black text-white">Next steps</h2>
          <p className="mt-3 text-sm leading-7 text-silver">
            Send or confirm your project details, domain status, GitHub repository link, preferred pages, colors,
            and any business or server information Torey needs.
          </p>
          {params.session_id ? (
            <p className="mt-4 break-all rounded-lg border border-white/10 bg-white/[0.05] p-4 text-sm text-silver">
              Stripe Session ID: {params.session_id}
            </p>
          ) : null}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/request">Request Website</ButtonLink>
            <ButtonLink href="/github-setup" variant="secondary">GitHub Setup Guide</ButtonLink>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
