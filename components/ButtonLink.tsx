import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-gradient-to-r from-electric via-silver to-volt text-ink shadow-glow hover:translate-y-[-1px]",
  secondary:
    "border border-white/12 bg-white/[0.06] text-white hover:border-electric/50 hover:bg-white/[0.1]",
  ghost: "text-silver hover:text-white"
};

export function ButtonLink({ href, children, variant = "primary", className }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition",
        variants[variant],
        className
      )}
    >
      {children}
      {variant !== "ghost" ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
    </Link>
  );
}
