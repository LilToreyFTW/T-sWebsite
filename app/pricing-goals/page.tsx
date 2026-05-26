import type { Metadata } from "next";
import { Calculator, Target } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { InfoNotice } from "@/components/InfoNotice";
import { PageHeader } from "@/components/PageHeader";
import { PricingGoalCard } from "@/components/PricingGoalCard";
import { PricingPackageCard } from "@/components/PricingPackageCard";
import { SectionWrapper } from "@/components/SectionWrapper";
import { incomeGoals, pricingPackages } from "@/lib/site-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Pricing Goals & Service Value",
  description:
    "Clear service goals, starter pricing guidance, and project setup information for customers who want a website built by Torey Hancock."
};

export default function PricingGoalsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing & goals"
        title="Pricing Goals & Service Value"
        description="Clear service goals, starter pricing guidance, and project setup information for customers who want a website built by Torey Hancock."
        actions={[
          { label: "Request a Website", href: "/request" },
          { label: "GitHub Setup Guide", href: "/github-setup", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Target className="h-8 w-8 text-electric" aria-hidden="true" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-electric">Service income goals</p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Service Goals Built Around Affordable Website Work
            </h2>
            <p className="mt-4 text-base leading-8 text-muted">
              Torey Hancock&apos;s goal is to build affordable, useful websites for businesses, streamers, creators,
              and gaming communities while creating a steady service income.
            </p>
            <InfoNotice title="No income guarantee" variant="warning" className="mt-6">
              <p>
                These numbers are business goals and estimated service-value targets. They are not guaranteed
                earnings or guaranteed customer results.
              </p>
            </InfoNotice>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {incomeGoals.map((goal) => (
              <PricingGoalCard key={goal.label} {...goal} />
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Calculator className="h-8 w-8 text-volt" aria-hidden="true" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-volt">Suggested pricing structure</p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">Quote-based pricing for different project sizes.</h2>
            <p className="mt-4 text-base leading-8 text-muted">
              Pricing depends on project size, page count, setup needs, form requirements, GitHub handoff, update
              work, domain connection, and how much content the customer provides.
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {pricingPackages.map((item) => (
            <PricingPackageCard key={item.title} {...item} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-5 lg:grid-cols-3">
          <InfoNotice title="Customer-owned domain" variant="info">
            <p>
              Customers purchase their own domain and keep ownership. Torey can help connect the finished website
              after the required DNS details are available.
            </p>
          </InfoNotice>
          <InfoNotice title="Repository handoff" variant="success">
            <p>
              Customers can invite {siteConfig.githubUsername} to a GitHub repository so Torey can build and push
              the completed website files into the customer&apos;s project.
            </p>
          </InfoNotice>
          <InfoNotice title="Quote before work" variant="warning">
            <p>
              A quote should be reviewed before work starts, especially for business sites, game server websites,
              custom pages, or hourly update work.
            </p>
          </InfoNotice>
        </div>
      </SectionWrapper>

      <CTASection
        title="Need pricing for a real project?"
        description="Send your project type, pages, colors, domain status, GitHub repository status, and business or server details so Torey can review the scope."
        primaryLabel="Start Website Request"
        secondaryLabel="Read GitHub Setup"
        secondaryHref="/github-setup"
      />
    </>
  );
}
