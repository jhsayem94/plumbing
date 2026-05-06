import Link from "next/link";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-xl border text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "border-primary bg-primary px-5 py-3 text-white hover:bg-[#1f63b2]",
        ghost: "border-stroke bg-white/5 px-5 py-3 text-white hover:bg-white/10",
        secondary: "border-stroke bg-white px-5 py-3 text-ink hover:bg-slate-50"
      },
      size: {
        default: "h-12",
        sm: "h-10 px-4"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default"
    }
  }
);

export function Button({ className, variant, size, asChild = false, href, ...props }) {
  const classes = cn(buttonVariants({ variant, size, className }));

  if (href) {
    return <Link href={href} className={classes} {...props} />;
  }

  const Component = asChild ? "span" : "button";
  return <Component className={classes} {...props} />;
}
