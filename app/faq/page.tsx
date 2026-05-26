import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about domains, website requests, business licensing, PC builder websites, gaming server websites, streamer websites, hosting, and project timing."
};

export default function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Questions customers usually ask before starting."
        description="Plain-language answers about domains, business requirements, PC builder sites, streamer websites, gaming communities, server setup, hosting, and project timing."
        actions={[{ label: "Request a Website", href: "/request" }]}
      />

      <SectionWrapper>
        <div className="mx-auto max-w-4xl">
          <FAQAccordion />
        </div>
      </SectionWrapper>

      <CTASection
        title="Still deciding what you need?"
        description="Start with the request form and describe the project in plain language. Torey can review the details and explain what the website may require."
        primaryLabel="Start Website Request"
        secondaryLabel="View Services"
        secondaryHref="/services"
      />
    </>
  );
}
