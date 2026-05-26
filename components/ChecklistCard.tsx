import { CheckCircle2 } from "lucide-react";

type ChecklistCardProps = {
  title: string;
  description?: string;
  items: string[];
};

export function ChecklistCard({ title, description, items }: ChecklistCardProps) {
  return (
    <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
      <h2 className="text-2xl font-black text-white">{title}</h2>
      {description ? <p className="mt-3 text-sm leading-7 text-muted">{description}</p> : null}
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-silver">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-volt" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
