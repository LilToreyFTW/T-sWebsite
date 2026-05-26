import { AlertCircle, Info, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type InfoNoticeProps = {
  title: string;
  children: React.ReactNode;
  variant?: "info" | "warning" | "success";
  className?: string;
};

const styles = {
  info: {
    wrapper: "border-electric/25 bg-electric/10",
    icon: "border-electric/30 bg-electric/10 text-electric",
    title: "text-electric",
    Icon: Info
  },
  warning: {
    wrapper: "border-amber/25 bg-amber/10",
    icon: "border-amber/30 bg-amber/10 text-amber",
    title: "text-amber",
    Icon: AlertCircle
  },
  success: {
    wrapper: "border-volt/25 bg-volt/10",
    icon: "border-volt/30 bg-volt/10 text-volt",
    title: "text-volt",
    Icon: ShieldCheck
  }
};

export function InfoNotice({ title, children, variant = "info", className }: InfoNoticeProps) {
  const style = styles[variant];
  const Icon = style.Icon;

  return (
    <aside className={cn("rounded-lg border p-6 shadow-glow", style.wrapper, className)}>
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className={cn("h-fit rounded-lg border p-3", style.icon)}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <p className={cn("text-sm font-bold uppercase tracking-[0.16em]", style.title)}>{title}</p>
          <div className="mt-2 text-sm leading-7 text-silver">{children}</div>
        </div>
      </div>
    </aside>
  );
}
