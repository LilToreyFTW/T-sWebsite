import type { Metadata } from "next";
import { RequestForm } from "@/components/RequestForm";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Request a Website",
  description:
    "Submit a website request for a business website, streamer website, game server website, PC builder website, restaurant website, hardware store website, or custom project."
};

export default function RequestPage() {
  return (
    <>
      <PageHeader
        eyebrow="Request a website"
        title="Start your website request."
        description="Use this form to prepare the project details Torey Hancock needs to review your website, domain setup, colors, pages, business requirements, and next steps."
      />

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="space-y-5">
            <div className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
              <h2 className="text-xl font-black text-white">Before you submit</h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                Customers are responsible for purchasing their own domain name. Torey can help connect the domain to
                the website after the required domain/DNS details are available.
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
              <h2 className="text-xl font-black text-white">What to include</h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                Include the website purpose, desired tabs/pages, preferred colors, logo or image links, social links,
                contact details, and any business license or server information that applies.
              </p>
            </div>
            <div className="rounded-lg border border-electric/25 bg-electric/10 p-6 shadow-glow">
              <h2 className="text-xl font-black text-white">GitHub handoff</h2>
              <p className="mt-3 text-sm leading-7 text-silver">
                If you want Torey to push website files into your own project, create a GitHub repository with a
                README and .gitignore file, then invite {siteConfig.githubUsername} as a collaborator.
              </p>
            </div>
            <div className="rounded-lg border border-amber/25 bg-amber/10 p-6 shadow-glow">
              <h2 className="text-xl font-black text-white">Legal/business reminder</h2>
              <p className="mt-3 text-sm leading-7 text-silver">
                Customers requesting real business sites should already own or be pursuing the required license, LLC,
                permit, or legal permission for their business type.
              </p>
            </div>
          </aside>
          <RequestForm />
        </div>
      </SectionWrapper>
    </>
  );
}
