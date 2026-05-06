"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDroplet, faPhone } from "@fortawesome/free-solid-svg-icons";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
            <FontAwesomeIcon icon={faDroplet} className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[1.7rem] font-bold leading-none text-ink">{site.name}</div>
            <div className="text-[11px] uppercase tracking-[0.12em] text-slate-500">{site.tagline}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-primary",
                  active && "bg-secondary text-primary"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a href={`tel:${site.phoneHref}`} className="flex items-center gap-2 text-sm font-semibold text-primary">
            <FontAwesomeIcon icon={faPhone} className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
          <Button href="/contact">Book Now</Button>
        </div>
      </Container>
    </header>
  );
}
