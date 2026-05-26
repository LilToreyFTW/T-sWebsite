import type { Metadata } from "next";
import { RadioTower } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceCard } from "@/components/ServiceCard";
import { streamerFeatures } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Streamer Websites",
  description:
    "Streamer website services for Twitch streamers, Kick streamers, YouTubers, content creators, social links, schedules, sponsors, merch, and community Discord sections."
};

export default function StreamerWebsitesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Streamer websites"
        title="Websites for Streamers and Content Creators"
        description="A creator website gives your audience, sponsors, and community one polished place to find your links, schedule, content, brand story, and contact information."
        actions={[
          { label: "Request a Streamer Site", href: "/request" },
          { label: "View Services", href: "/services", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-5 lg:grid-cols-3">
          {streamerFeatures.map((feature) => (
            <ServiceCard key={feature.title} {...feature} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-lg border border-electric/25 bg-electric/10 p-6 shadow-glow sm:p-8">
            <RadioTower className="h-8 w-8 text-electric" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-black text-white">Built for creator workflows.</h2>
            <p className="mt-4 text-sm leading-7 text-silver">
              Torey can build Twitch websites, Kick websites, YouTube creator pages, schedule sections, social
              links, panels, brand pages, about pages, sponsor contact sections, Discord sections, and merch sections
              if needed.
            </p>
          </article>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Twitch websites",
              "Kick websites",
              "YouTube creator pages",
              "Stream schedule",
              "Social links",
              "Panels",
              "Brand page",
              "About page",
              "Contact for sponsors",
              "Community Discord section",
              "Merch section if needed"
            ].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-panel/80 p-4 text-sm font-semibold text-silver">
                {item}
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        title="Give your creator brand a real home."
        description="Send your creator name, platforms, schedule, social links, Discord invite, brand colors, sponsor contact needs, and merch details if you have them."
        primaryLabel="Start Streamer Website Request"
      />
    </>
  );
}
