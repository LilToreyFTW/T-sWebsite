import type { Metadata } from "next";
import { Code2, Globe2, ShieldCheck } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Torey Hancock, who builds websites and digital setups for businesses, streamers, gaming communities, server owners, and online brands."
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Torey"
        title="Websites and digital setups built with clear goals."
        description="Torey Hancock builds websites and digital setups for businesses, streamers, gaming communities, server owners, and online brands that need a professional online presence."
        actions={[
          { label: "Request a Website", href: "/request" },
          { label: "Contact Torey", href: "/contact", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <Code2 className="h-7 w-7 text-electric" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-black text-white">What Torey builds</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Business websites, streamer websites, game server websites, online brand pages, starter sites,
              community websites, and project-specific digital setup support.
            </p>
          </article>
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <Globe2 className="h-7 w-7 text-volt" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-black text-white">Why domain ownership matters</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              The customer should own the domain because the domain is the website address and an important business
              asset. Torey can help connect it after the customer buys it.
            </p>
          </article>
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <ShieldCheck className="h-7 w-7 text-amber" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-black text-white">How the process works</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Customers provide the website goal, business or brand details, colors, page ideas, domain status, and
              required legal/business information. Torey builds around those details.
            </p>
          </article>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="mx-auto max-w-4xl rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-electric">{siteConfig.shortName}</p>
          <h2 className="mt-3 text-3xl font-black text-white">Direct, useful, and built for real customers.</h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-muted">
            <p>
              The goal is simple: help customers get a website that explains what they do, looks professional on
              mobile and desktop, and gives visitors a clear way to act.
            </p>
            <p>
              Torey helps small business owners, new online business owners, restaurants, hardware stores, PC
              builders, streamers, content creators, game server owners, gaming communities, and people who need
              guidance on website setup.
            </p>
            <p>
              The work stays practical and honest. No fake claims, no fake numbers, no fake testimonials, and no
              promise that a website alone guarantees sales, revenue, ranking, or business success.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        title="Have a project Torey can review?"
        description="Send the idea, domain status, preferred colors, page list, contact details, and any business or server requirements."
        primaryLabel="Request a Website"
      />
    </>
  );
}
