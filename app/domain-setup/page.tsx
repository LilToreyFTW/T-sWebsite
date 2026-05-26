import type { Metadata } from "next";
import { Globe2, LockKeyhole, TimerReset } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { DomainNotice } from "@/components/DomainNotice";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { domainChecklist } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Domain Setup Information",
  description:
    "Plain-language domain setup information for customers who need to purchase a domain and connect it to a Vercel website."
};

export default function DomainSetupPage() {
  return (
    <>
      <PageHeader
        eyebrow="Domain setup"
        title="Domain Setup Information"
        description="A domain is the website address, like yourbusiness.com. Customers must buy and own their own domain before it can be connected to the finished website."
        actions={[
          { label: "Request a Website", href: "/request" },
          { label: "See Requirements", href: "/requirements", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <DomainNotice />
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="grid gap-5 lg:grid-cols-3">
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <Globe2 className="h-7 w-7 text-electric" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-black text-white">Buy the domain first.</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Recommended providers can include GoDaddy or other trusted providers. Torey Hancock does not sell
              domains directly on this website unless a future domain reseller system is added.
            </p>
          </article>
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <LockKeyhole className="h-7 w-7 text-volt" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-black text-white">Use safe access.</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Customers should never hand over passwords unless they understand the risk. Prefer sharing DNS records
              or inviting access safely through the domain provider when possible.
            </p>
          </article>
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <TimerReset className="h-7 w-7 text-amber" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-black text-white">DNS can take time.</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Domain connection depends on registrar settings. DNS records may need to be changed and DNS
              propagation can take time after records are updated.
            </p>
          </article>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-electric">Connection flow</p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">How domain connection usually works.</h2>
            <p className="mt-4 text-base leading-8 text-muted">
              The customer purchases the domain and remains the domain owner. After the website is deployed to
              Vercel, Torey can guide or help connect the domain using the required DNS settings from Vercel and the
              customer&apos;s domain registrar.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <h3 className="text-xl font-black text-white">Before domain connection, have this ready:</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {domainChecklist.map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-silver">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        title="Already have a domain?"
        description="Include the domain name, where it was purchased, and whether you can safely provide DNS access or records when you submit the request."
        primaryLabel="Start Website Request"
      />
    </>
  );
}
