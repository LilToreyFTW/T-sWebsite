import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { RequirementCard } from "@/components/RequirementCard";
import { SectionWrapper } from "@/components/SectionWrapper";
import { requirementGroups } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Project Requirements",
  description:
    "Project requirements for website requests, domains, business licensing, PC builder sites, gaming server websites, and customer-provided details."
};

export default function RequirementsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Project requirements"
        title="What customers need before requesting a site."
        description="A clean project starts with accurate details. This page explains what customers should provide before requesting a business website, streamer site, gaming community site, or server build."
        actions={[
          { label: "Request a Website", href: "/request" },
          { label: "Domain Setup Info", href: "/domain-setup", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-5">
          {requirementGroups.map((group) => (
            <RequirementCard key={group.title} {...group} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="rounded-lg border border-amber/25 bg-amber/10 p-6 shadow-glow sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">Customer responsibility</p>
          <h2 className="mt-2 text-2xl font-black text-white">
            Torey Hancock builds the website based on the information the customer gives him.
          </h2>
          <p className="mt-4 text-sm leading-7 text-silver">
            Customers should provide a brief description of what they want the website to be about, their preferred
            site colors, the tabs/pages they want, accurate business details, domain status, social links, and any
            required legal/business information. Business websites, ecommerce-style websites, gaming websites, and
            server websites may require different setup time and different pricing.
          </p>
        </div>
      </SectionWrapper>

      <CTASection
        title="Have your details ready?"
        description="Use the request form to send your website name, purpose, domain status, colors, pages, business requirements, server details, and contact information."
        primaryLabel="Open Request Form"
      />
    </>
  );
}
