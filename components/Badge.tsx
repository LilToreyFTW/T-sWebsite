import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full border border-electric/25 bg-electric/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-electric",
        className
      )}
    >
      {children}
    </span>
  );
}
