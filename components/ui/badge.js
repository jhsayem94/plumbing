import { cn } from "@/lib/utils";

export function Badge({ className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-primary/10 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary",
        className
      )}
      {...props}
    />
  );
}
