import type { Metadata } from "next";
import { ServerCog } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceCard } from "@/components/ServiceCard";
import { serverBuilds } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Game Server Building & Setup Services",
  description:
    "Game server building, setup guidance, and community website services for FiveM, Minecraft, Minecraft Forge, Rust, ARMA Reforger, and more."
};

export default function ServerBuildingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Server building"
        title="Game Server Building & Setup Services"
        description="Torey Hancock can help plan server projects and build websites for FiveM, Minecraft, Minecraft Forge, Rust, ARMA Reforger, and other gaming communities."
        actions={[
          { label: "Request Server Help", href: "/request" },
          { label: "View Domain Info", href: "/domain-setup", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-5 lg:grid-cols-2">
          {serverBuilds.map((server) => (
            <ServiceCard key={server.title} {...server} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="rounded-lg border border-electric/25 bg-electric/10 p-6 shadow-glow sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="h-fit rounded-lg border border-electric/30 bg-electric/10 p-3 text-electric">
              <ServerCog className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-electric">Quote required</p>
              <h2 className="mt-2 text-2xl font-black text-white">Every server project is different.</h2>
              <p className="mt-4 text-sm leading-7 text-silver">
                Every server project is different. A quote is required after reviewing the requested features,
                server type, and website needs. Game server work depends on legal, allowed, and customer-owned
                resources. No illegal, stolen, leaked, or unauthorized resources should be requested.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <h2 className="text-xl font-black text-white">Server Website Pages</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Rules, staff, whitelist applications, ban appeals, store information, Discord info, status pages,
              updates, and community guidelines.
            </p>
          </article>
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <h2 className="text-xl font-black text-white">Community Organization</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Clear public pages help players understand what the server is, how to join, what rules apply, and how
              staff handles applications.
            </p>
          </article>
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
            <h2 className="text-xl font-black text-white">Discord Placeholder</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Discord links and integration sections can be added when the customer provides the server invite,
              branding, and community details.
            </p>
          </article>
        </div>
      </SectionWrapper>

      <CTASection
        title="Need a server website or setup review?"
        description="Send the server name, game type, requested features, rules, Discord link, branding, and application forms you want included."
        primaryLabel="Start Server Request"
      />
    </>
  );
}
