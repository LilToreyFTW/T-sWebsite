import type { IncomeGoal } from "@/lib/site-data";

export function PricingGoalCard({ label, value, description }: IncomeGoal) {
  return (
    <article className="rounded-lg border border-electric/25 bg-electric/10 p-5 shadow-glow">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric">{label}</p>
      <p className="mt-3 text-3xl font-black text-white">{value} / {label}</p>
      <p className="mt-3 text-sm leading-7 text-silver">{description}</p>
    </article>
  );
}
