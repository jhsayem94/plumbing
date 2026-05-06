import { cn } from "@/lib/utils";

export function Card({ className, ...props }) {
  return <div className={cn("rounded-[24px] border border-stroke bg-white shadow-soft", className)} {...props} />;
}
