import { Badge } from "@/components/Badge";
import { ButtonLink } from "@/components/ButtonLink";
import { cn } from "@/lib/utils";

type Action = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
};

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: Action[];
  className?: string;
};

export function PageHeader({ eyebrow, title, description, actions, className }: PageHeaderProps) {
  return (
    <header className={cn("relative overflow-hidden border-b border-white/10 bg-ink-soft", className)}>
      <div className="absolute inset-0 bg-steel-grid bg-[length:32px_32px] opacity-[0.12]" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/70 to-transparent" aria-hidden="true" />
      <div className="container-shell relative py-16 sm:py-20 lg:py-24">
        {eyebrow ? <Badge>{eyebrow}</Badge> : null}
        <div className="mt-5 max-w-4xl">
          <h1 className="text-balance text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted sm:text-xl">{description}</p>
        </div>
        {actions?.length ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {actions.map((action) => (
              <ButtonLink key={action.href} href={action.href} variant={action.variant}>
                {action.label}
              </ButtonLink>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}
