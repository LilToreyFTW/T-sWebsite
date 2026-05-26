import { ServerCog, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/Badge";
import { ButtonLink } from "@/components/ButtonLink";
import { siteConfig } from "@/lib/site-config";

const heroPoints = [
  "Business websites",
  "Streamer websites",
  "Game server websites",
  "FiveM, Minecraft, Rust, ARMA Reforger, Minecraft Forge",
  "Domain connection support"
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-ink">
      <div className="absolute inset-0 bg-steel-grid bg-[length:36px_36px] opacity-[0.13]" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric to-transparent" aria-hidden="true" />

      <div className="container-shell relative grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <Badge>{siteConfig.shortName}</Badge>
          <h1 className="mt-5 text-balance text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Custom Websites & Game Server Builds by Torey Hancock
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
            Professional website creation for businesses, streamers, gaming communities, and server owners. Bring
            your idea, domain, colors, and business details - I&apos;ll help turn it into a real website.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/request">Request a Website</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              View Services
            </ButtonLink>
            <ButtonLink href="/domain-setup" variant="secondary">
              Domain Setup Info
            </ButtonLink>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {heroPoints.map((point) => (
              <span
                key={point}
                className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-silver"
              >
                {point}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="rounded-lg border border-white/10 bg-premium-line p-[1px] shadow-glow">
            <div className="rounded-lg bg-panel/95 p-4 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber" />
                  <span className="h-3 w-3 rounded-full bg-volt" />
                </div>
                <span className="rounded-full border border-electric/20 bg-electric/10 px-3 py-1 text-xs font-bold text-electric">
                  Build preview
                </span>
              </div>

              <div className="grid gap-4 pt-5">
                <div className="rounded-lg border border-electric/20 bg-electric/10 p-5">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-electric" aria-hidden="true" />
                    <h2 className="text-lg font-black text-white">Websites Built for Real Goals</h2>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-silver">
                    Business pages, creator hubs, server communities, forms, service pages, rules pages, and launch
                    guidance.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                    <ShieldCheck className="h-5 w-5 text-volt" aria-hidden="true" />
                    <h3 className="mt-3 font-black text-white">Customer-owned domain</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">You purchase it. Torey can help connect it.</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                    <ServerCog className="h-5 w-5 text-electric" aria-hidden="true" />
                    <h3 className="mt-3 font-black text-white">Server-ready pages</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">Rules, staff, apps, Discord, and updates.</p>
                  </div>
                </div>

                <div className="rounded-lg border border-white/10 bg-ink-soft p-4">
                  <div className="grid gap-3">
                    {["Home", "Services", "Rules", "Applications", "Contact"].map((item, index) => (
                      <div key={item} className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-xs font-black text-electric">
                          {index + 1}
                        </span>
                        <span className="h-2 flex-1 rounded-full bg-white/10">
                          <span
                            className="block h-2 rounded-full bg-gradient-to-r from-electric to-volt"
                            style={{ width: `${88 - index * 10}%` }}
                          />
                        </span>
                        <span className="w-24 text-xs font-semibold text-silver">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
