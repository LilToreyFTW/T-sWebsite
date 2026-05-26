import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { DomainNotice } from "@/components/DomainNotice";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceCard } from "@/components/ServiceCard";
import { detailedServices } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website build services for businesses, streamers, gaming communities, server owners, PC builders, restaurants, hardware stores, and online brands."
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Custom website services for businesses, streamers, and game communities."
        description="Torey Hancock builds practical, professional websites for customers who need a clear online presence without needing to understand coding, DNS, hosting, or setup details."
        actions={[
          { label: "Request a Website", href: "/request" },
          { label: "See Requirements", href: "/requirements", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-5 lg:grid-cols-2">
          {detailedServices.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="rounded-lg border border-amber/25 bg-amber/10 p-6 shadow-glow sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="h-fit rounded-lg border border-amber/30 bg-amber/10 p-3 text-amber">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">Important PC builder requirement</p>
              <h2 className="mt-2 text-2xl font-black text-white">
                PC building, PC sales, desktop sales, gaming desktop sales, laptop sales, and computer service
                websites require legal authority.
              </h2>
              <p className="mt-4 text-sm leading-7 text-silver">
                Customers requesting PC building, PC sales, desktop sales, gaming desktop sales, laptop sales, or
                computer service websites must be legally allowed to sell those products/services and should have
                the proper business license, LLC, or legal approval.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <DomainNotice />
      </SectionWrapper>

      <CTASection />
    </>
  );
}
