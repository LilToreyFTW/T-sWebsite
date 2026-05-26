import { FolderGit2 } from "lucide-react";
import type { GitHubSetupStep } from "@/lib/site-data";

export function GitHubStepCard({ step, title, description, examples }: GitHubSetupStep) {
  return (
    <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg border border-electric/30 bg-electric/10 text-sm font-black text-electric">
          {step}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <FolderGit2 className="h-5 w-5 text-volt" aria-hidden="true" />
            <h3 className="text-xl font-black text-white">{title}</h3>
          </div>
          <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
        </div>
      </div>
      {examples?.length ? (
        <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric">Repository name examples</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {examples.map((example) => (
              <code key={example} className="rounded-md border border-white/10 bg-ink-soft px-3 py-2 text-xs text-silver">
                {example}
              </code>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}
