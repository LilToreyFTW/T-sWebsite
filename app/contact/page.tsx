import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Torey Hancock about business website builds, streamer websites, game server websites, server setup, domain connection, and project requests."
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact Torey about a website or server project."
        description="Use this page for general questions. For the fastest project review, use the request form and include the website type, domain status, colors, pages, and project details."
        actions={[
          { label: "Request a Website", href: "/request" },
          { label: "View Services", href: "/services", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="space-y-5">
            <div className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
              <Mail className="h-7 w-7 text-electric" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-black text-white">Email</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{siteConfig.contactEmail}</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
              <MessageCircle className="h-7 w-7 text-volt" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-black text-white">Discord</h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                Discord contact details can be added when Torey is ready to publish them.
              </p>
            </div>
            <div className="rounded-lg border border-electric/25 bg-electric/10 p-6 shadow-glow">
              <h2 className="text-xl font-black text-white">Need a full project review?</h2>
              <p className="mt-3 text-sm leading-7 text-silver">
                The request form is better for website builds because it collects the project type, colors, domain
                status, pages, and legal confirmations in one place.
              </p>
              <div className="mt-5">
                <ButtonLink href="/request" className="w-full">
                  Open Request Form
                </ButtonLink>
              </div>
            </div>
          </aside>

          <form className="rounded-lg border border-white/10 bg-panel/80 p-5 shadow-glow sm:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="field-label">Name</label>
                <input id="name" className="input-field mt-2" />
              </div>
              <div>
                <label htmlFor="email" className="field-label">Email</label>
                <input id="email" type="email" className="input-field mt-2" />
              </div>
              <div>
                <label htmlFor="service" className="field-label">Service inquiry</label>
                <select id="service" className="input-field mt-2">
                  <option>Business Website</option>
                  <option>Game Server Website</option>
                  <option>Streamer Website</option>
                  <option>Server Setup</option>
                  <option>Domain Connection</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="contactDomain" className="field-label">Domain status</label>
                <select id="contactDomain" className="input-field mt-2">
                  <option>I own a domain</option>
                  <option>I need to buy one</option>
                  <option>I am not sure yet</option>
                </select>
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="field-label">Business inquiry message</label>
              <textarea id="message" rows={7} className="input-field mt-2 resize-y" />
            </div>
            <button
              type="button"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] px-6 py-3 text-sm font-black text-white transition hover:border-electric/50 hover:bg-white/[0.1] sm:w-fit"
            >
              Prepare Inquiry
            </button>
            <p className="mt-4 text-sm leading-6 text-muted">
              General contact handling can be connected when Torey chooses an email or form service. For project
              reviews, the request form collects more complete details.
            </p>
          </form>
        </div>
      </SectionWrapper>
    </>
  );
}
