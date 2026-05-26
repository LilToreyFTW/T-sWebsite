import Link from "next/link";
import { MonitorCog } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { siteConfig } from "@/lib/site-config";

const quickLinks = [
  { label: "Pay for Services", href: "/pay" },
  { label: "Request Quote", href: "/request" },
  { label: "Pricing & Goals", href: "/pricing-goals" },
  { label: "GitHub Setup", href: "/github-setup" },
  { label: "Request Website", href: "/request" },
  { label: "Services", href: "/services" },
  { label: "Domain Setup", href: "/domain-setup" },
  { label: "Requirements", href: "/requirements" },
  { label: "FAQ", href: "/faq" },
  { label: "Legal", href: "/legal" }
];

const serviceLinks = [
  { label: "Business Websites", href: "/business-websites" },
  { label: "Server Building", href: "/server-building" },
  { label: "Streamer Websites", href: "/streamer-websites" },
  { label: "Pricing & Goals", href: "/pricing-goals" },
  { label: "GitHub Setup", href: "/github-setup" },
  { label: "Owner Login", href: "/owner/login" },
  { label: "Billing", href: "/billing" },
  { label: "Contact", href: "/contact" }
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink-soft">
      <div className="container-shell py-12">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-electric/30 bg-electric/10 text-electric">
                <MonitorCog className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg font-black text-white">{siteConfig.siteName}</span>
                <span className="block text-sm font-semibold text-muted">Built by {siteConfig.ownerName}</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
              Custom websites and digital setup support for real businesses, streamers, gaming communities, server
              owners, PC builders, and online brands.
            </p>
            <p className="mt-4 rounded-lg border border-amber/25 bg-amber/10 p-4 text-sm leading-7 text-silver">
              Domain notice: customers purchase and own their own domain. Torey can help connect it after the
              required DNS details are provided.
            </p>
            <p className="mt-4 rounded-lg border border-electric/25 bg-electric/10 p-4 text-sm leading-7 text-silver">
              Stripe payment notice: payments are processed securely through Stripe. This website does not store raw
              card details or provide payout controls.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-white">Quick links</h2>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <Link href={link.href} className="text-sm text-muted transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-white">Services</h2>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <Link href={link.href} className="text-sm text-muted transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
            <h2 className="text-lg font-black text-white">Have a website idea?</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Bring the idea, domain status, colors, pages, and details. Torey will review the request and explain
              the next steps.
            </p>
            <div className="mt-5">
              <ButtonLink href="/request" className="w-full">
                Start a Project
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {year} {siteConfig.siteName}. All rights reserved.</p>
          <p>{siteConfig.shortName} is the short display brand for {siteConfig.ownerName}.</p>
        </div>
      </div>
    </footer>
  );
}
