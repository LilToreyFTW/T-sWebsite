import { cn } from "@/lib/utils";

type SectionWrapperProps = {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
};

export function SectionWrapper({ children, className, innerClassName, id }: SectionWrapperProps) {
  return (
    <section id={id} className={cn("relative py-16 sm:py-20", className)}>
      <div className={cn("container-shell", innerClassName)}>{children}</div>
    </section>
  );
}
