import { ButtonLink } from "@/components/ButtonLink";

type CTASectionProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CTASection({
  title = "Ready to get your website started?",
  description = "Share the project details, domain status, colors, pages, and goals so Torey Hancock can review the request and talk through the next steps.",
  primaryLabel = "Start Website Request",
  primaryHref = "/request",
  secondaryLabel = "See Requirements",
  secondaryHref = "/requirements"
}: CTASectionProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-shell">
        <div className="overflow-hidden rounded-lg border border-white/10 bg-premium-line p-[1px] shadow-glow">
          <div className="rounded-lg bg-ink-soft/95 p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-volt">Start the conversation</p>
                <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">{title}</h2>
                <p className="mt-4 text-base leading-8 text-muted">{description}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
                <ButtonLink href={secondaryHref} variant="secondary">
                  {secondaryLabel}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
