import { CheckCircle2 } from "lucide-react";
import type { PricingPackage } from "@/lib/site-data";

export function PricingPackageCard({ title, bestFor, includes, priceNote, valueRange }: PricingPackage) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow transition hover:-translate-y-1 hover:border-electric/45">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-volt">{priceNote}</p>
        <h3 className="mt-3 text-xl font-black text-white">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{bestFor}</p>
        {valueRange ? (
          <p className="mt-4 rounded-lg border border-volt/25 bg-volt/10 px-4 py-3 text-sm font-bold text-volt">
            Hourly value range: {valueRange}
          </p>
        ) : null}
      </div>
      <ul className="mt-5 grid gap-3">
        {includes.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-silver">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-volt" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
