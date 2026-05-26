import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { CardItem } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type ServiceCardProps = CardItem & {
  className?: string;
};

export function ServiceCard({ title, description, items, href, eyebrow, className }: ServiceCardProps) {
  const content = (
    <article
      className={cn(
        "group flex h-full flex-col rounded-lg border border-white/10 bg-panel/76 p-6 shadow-glow transition duration-300 hover:-translate-y-1 hover:border-electric/45",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          {eyebrow ? <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-volt">{eyebrow}</p> : null}
          <h3 className="text-xl font-black text-white">{title}</h3>
        </div>
        {href ? (
          <span className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-electric transition group-hover:border-electric/50 group-hover:bg-electric/10">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        ) : null}
      </div>
      <p className="mt-4 text-sm leading-7 text-muted">{description}</p>
      {items?.length ? (
        <ul className="mt-5 space-y-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-silver">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-volt" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="block h-full focus:outline-none focus:ring-2 focus:ring-electric/50">
      {content}
    </Link>
  );
}
