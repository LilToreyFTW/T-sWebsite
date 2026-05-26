import type { Metadata } from "next";
import { BriefcaseBusiness } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceCard } from "@/components/ServiceCard";
import { businessWebsiteTypes } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Websites for Real Businesses",
  description:
    "Professional business website services for restaurants, hardware stores, PC sales businesses, local stores, service providers, online businesses, brands, and portfolios."
};

export default function BusinessWebsitesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Business websites"
        title="Websites for Real Businesses"
        description="Torey Hancock builds websites for real businesses that need a professional online presence customers can understand and trust."
        actions={[
          { label: "Request a Business Site", href: "/request" },
          { label: "Read Requirements", href: "/requirements", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-5 lg:grid-cols-3">
          {businessWebsiteTypes.map((item) => (
            <ServiceCard key={item.title} {...item} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-lg border border-volt/25 bg-volt/10 p-6 shadow-glow sm:p-8">
            <BriefcaseBusiness className="h-8 w-8 text-volt" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-black text-white">Business types Torey can help with.</h2>
            <p className="mt-4 text-sm leading-7 text-silver">
              Restaurants, hardware stores, PC sales/building businesses, local stores, service providers, online
              businesses, brand pages, and portfolio pages can all request a clean website build.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Restaurants",
              "Hardware stores",
              "PC sales/building businesses",
              "Local stores",
              "Service providers",
              "Online businesses",
              "Brand pages",
              "Portfolio pages"
            ].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-panel/80 p-4 text-sm font-semibold text-silver">
                {item}
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="rounded-lg border border-amber/25 bg-amber/10 p-6 shadow-glow sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">Required for real businesses</p>
          <h2 className="mt-2 text-2xl font-black text-white">
            To request a real business website, the customer should already have the correct business license,
            LLC, or legal permission required for their business type.
          </h2>
          <p className="mt-4 text-sm leading-7 text-silver">
            Torey Hancock builds the website based on the information the customer provides. Customers are
            responsible for accurate business details, legal authority, product/service claims, and permission to
            use any logos, images, or brand materials they provide.
          </p>
        </div>
      </SectionWrapper>

      <CTASection
        title="Ready to build a professional business website?"
        description="Bring the business name, domain status, page ideas, colors, contact info, products or services, and any required business details."
        primaryLabel="Request a Business Website"
      />
    </>
  );
}
