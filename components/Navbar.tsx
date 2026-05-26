"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MonitorCog, X } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { navLinks } from "@/lib/site-data";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/88 backdrop-blur-xl">
      <nav className="container-shell flex min-h-16 items-center justify-between gap-4 py-3" aria-label="Main navigation">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-electric/30 bg-electric/10 text-electric">
            <MonitorCog className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-black text-white sm:text-base">{siteConfig.shortName}</span>
            <span className="block truncate text-xs font-semibold text-muted">{siteConfig.ownerName}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 2xl:flex">
          {navLinks.slice(0, -1).map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-white/[0.06] hover:text-white",
                  isActive && "bg-white/[0.08] text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden 2xl:block">
          <ButtonLink href="/request" className="min-h-10 px-4 py-2">
            Request Website
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-white transition hover:border-electric/50 2xl:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <div className={cn("border-t border-white/10 2xl:hidden", isOpen ? "block" : "hidden")}>
        <div className="container-shell grid gap-2 py-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-silver transition hover:border-electric/50 hover:text-white",
                  isActive && "border-electric/40 bg-electric/10 text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
