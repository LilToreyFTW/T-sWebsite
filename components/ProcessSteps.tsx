import { processSteps } from "@/lib/site-data";

export function ProcessSteps() {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      {processSteps.map((step, index) => (
        <article key={step.title} className="rounded-lg border border-white/10 bg-panel/80 p-5 shadow-glow">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-electric/30 bg-electric/10 text-sm font-black text-electric">
            {index + 1}
          </div>
          <h3 className="mt-5 text-lg font-black text-white">{step.title}</h3>
          <p className="mt-3 text-sm leading-7 text-muted">{step.description}</p>
        </article>
      ))}
    </div>
  );
}
