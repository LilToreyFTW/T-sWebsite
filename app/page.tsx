import { AlertTriangle, BriefcaseBusiness, Cpu, CreditCard, DollarSign, FolderGit2, Globe2, ServerCog } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { DomainNotice } from "@/components/DomainNotice";
import { HeroSection } from "@/components/HeroSection";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceCard } from "@/components/ServiceCard";
import { ButtonLink } from "@/components/ButtonLink";
import { gameServerPreview, servicePackages, whatIBuild } from "@/lib/site-data";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <SectionWrapper>
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-electric">What I build</p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            Websites for businesses, streamers, online brands, and server communities.
          </h2>
          <p className="mt-4 text-base leading-8 text-muted">
            Torey Hancock builds clear, professional websites based on the information the customer provides:
            business details, goals, colors, page ideas, images, logos, and domain status.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {whatIBuild.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-volt">How it works</p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">A simple build process for non-technical customers.</h2>
          <p className="mt-4 text-base leading-8 text-muted">
            You do not need to know how to code. You do need to bring the idea, domain plan, accurate details,
            preferred colors, and the pages you want on the website.
          </p>
        </div>
        <div className="mt-10">
          <ProcessSteps />
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <FolderGit2 className="h-8 w-8 text-electric" aria-hidden="true" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-electric">GitHub handoff</p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Easy GitHub Handoff for Your Website Files
            </h2>
            <p className="mt-4 text-base leading-8 text-muted">
              Customers can create a simple GitHub repository with a README and .gitignore file, invite{" "}
              {siteConfig.githubUsername} as a collaborator, and Torey can build the website files directly into
              the customer&apos;s project.
            </p>
          </div>
          <ButtonLink href="/github-setup" variant="secondary">
            Read GitHub Setup Guide
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            "Create GitHub account",
            "Make empty repository",
            "Add README and .gitignore",
            `Invite ${siteConfig.githubUsername}`,
            "Torey builds and pushes the website"
          ].map((item, index) => (
            <article key={item} className="rounded-lg border border-white/10 bg-panel/80 p-5 shadow-glow">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-electric/30 bg-electric/10 text-sm font-black text-electric">
                {index + 1}
              </div>
              <h3 className="mt-4 text-base font-black text-white">{item}</h3>
            </article>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <DollarSign className="h-8 w-8 text-volt" aria-hidden="true" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-volt">Pricing preview</p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Affordable Website Work With Clear Service Goals
            </h2>
            <p className="mt-4 text-base leading-8 text-muted">
              Torey Hancock offers quote-based website work for businesses, streamers, gaming communities, and
              server owners. Pricing depends on the project size, number of pages, setup needs, and update work
              required.
            </p>
            <div className="mt-6">
              <ButtonLink href="/pricing-goals">View Pricing & Goals</ButtonLink>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Starter Website", "Quote required"],
              ["Business Website", "Quote required"],
              ["Game Server Website", "Quote required"],
              ["Hourly Updates", `${siteConfig.hourlyRange}/hour target range`]
            ].map(([title, value]) => (
              <article key={title} className="rounded-lg border border-white/10 bg-panel/80 p-5 shadow-glow">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-electric">{title}</p>
                <p className="mt-3 text-2xl font-black text-white">{value}</p>
              </article>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <CreditCard className="h-8 w-8 text-electric" aria-hidden="true" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-electric">Secure payment access</p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">Secure Payments Through Stripe</h2>
            <p className="mt-4 text-base leading-8 text-muted">
              Customers can pay project deposits, hourly website work, and approved website service payments through
              Stripe. Payment records stay private and are only reviewed by the owner.
            </p>
            <p className="mt-4 text-sm leading-7 text-silver">
              Payments are processed securely through Stripe. Torey Hancock can review completed project payments
              from the owner dashboard.
            </p>
          </div>
          <div className="rounded-lg border border-electric/25 bg-electric/10 p-6 shadow-glow sm:p-8">
            <h3 className="text-2xl font-black text-white">Pay deposits, hourly work, or approved quotes.</h3>
            <p className="mt-3 text-sm leading-7 text-silver">
              Every payment should clearly match the service being purchased. Custom work should be quoted before a
              customer pays.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/pay">Pay for Services</ButtonLink>
              <ButtonLink href="/request" variant="secondary">Request a Quote</ButtonLink>
              <ButtonLink href="/pricing-goals" variant="secondary">View Pricing & Goals</ButtonLink>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <DomainNotice />
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-lg border border-volt/25 bg-volt/10 p-3 text-volt">
                <BriefcaseBusiness className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-volt">Business requirements</p>
                <h2 className="mt-2 text-2xl font-black text-white">Real business websites require real business details.</h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  For real business websites, customers should already have the correct license, LLC, permits, or
                  business approval required for their business. This protects the customer and keeps the website
                  project professional.
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-lg border border-amber/25 bg-amber/10 p-6 shadow-glow sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-lg border border-amber/30 bg-amber/10 p-3 text-amber">
                <AlertTriangle className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">PC builder warning</p>
                <h2 className="mt-2 text-2xl font-black text-white">PC building websites are only for real builders.</h2>
                <p className="mt-3 text-sm leading-7 text-silver">
                  If you want a website for selling desktops, gaming PCs, laptops, or computer services, you must
                  actually know how to build computers and have legal permission to sell them.
                </p>
              </div>
            </div>
          </article>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-electric">Game server services</p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">Server setup and community website support.</h2>
            <p className="mt-4 text-base leading-8 text-muted">
              FiveM, Minecraft, Minecraft Forge, Rust, ARMA Reforger, and other communities can request server
              setup guidance, website pages, application flows, rules pages, staff pages, and Discord sections.
            </p>
          </div>
          <ButtonLink href="/server-building" variant="secondary">
            Explore Server Building
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {gameServerPreview.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow sm:p-8">
            <ServerCog className="h-8 w-8 text-electric" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-black text-white">Service packages</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Pricing depends on the website type, page count, content, domain setup, forms, server needs, and
              project complexity. Fixed prices are not shown until Torey provides official pricing.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href="/request">Request a Quote</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                View All Services
              </ButtonLink>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {servicePackages.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-5 lg:grid-cols-3">
          <article className="rounded-lg border border-electric/25 bg-electric/10 p-6 shadow-glow">
            <Globe2 className="h-7 w-7 text-electric" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-black text-white">Bring your own domain.</h2>
            <p className="mt-3 text-sm leading-7 text-silver">
              Customers purchase their own domain from GoDaddy or another trusted provider. Once the website is
              ready, Torey can help point the domain to the finished site.
            </p>
          </article>
          <article className="rounded-lg border border-volt/25 bg-volt/10 p-6 shadow-glow">
            <BriefcaseBusiness className="h-7 w-7 text-volt" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-black text-white">Use accurate business details.</h2>
            <p className="mt-3 text-sm leading-7 text-silver">
              If your website is for selling products or services, make sure you have the proper license, LLC,
              permit, or legal approval for your business type.
            </p>
          </article>
          <article className="rounded-lg border border-amber/25 bg-amber/10 p-6 shadow-glow">
            <Cpu className="h-7 w-7 text-amber" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-black text-white">PC builder sites require proof of responsibility.</h2>
            <p className="mt-3 text-sm leading-7 text-silver">
              PC sales and computer service websites are for customers who truly know the work and have the legal
              authority to offer it.
            </p>
          </article>
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
