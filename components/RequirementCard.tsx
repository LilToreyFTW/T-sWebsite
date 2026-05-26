import { ShieldCheck } from "lucide-react";
import type { CardItem } from "@/lib/site-data";

export function RequirementCard({ title, description, items }: CardItem) {
  return (
    <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
      <div className="flex items-start gap-4">
        <div className="rounded-lg border border-volt/20 bg-volt/10 p-3 text-volt">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-xl font-black text-white">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-muted">{description}</p>
        </div>
      </div>
      {items?.length ? (
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-silver">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
