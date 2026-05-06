import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faDroplet, faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { services, site } from "@/lib/content";
import { Container } from "@/components/layout/container";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Book Online" }
];

export function Footer() {
  return (
    <footer className="bg-[#1b2430] py-16 text-slate-300">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr_1fr_1fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                <FontAwesomeIcon icon={faDroplet} className="h-4 w-4" />
              </div>
              <div className="text-3xl font-bold text-white">{site.name}</div>
            </div>
            <p className="max-w-sm text-lg leading-8 text-slate-400">
              Trusted plumbing services in Luton and surrounding areas. Over 15 years of experience delivering quality workmanship to homes and businesses across Bedfordshire.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-white">Our Services</h3>
            <div className="space-y-3 text-lg">
              {services.slice(0, 5).map((service) => (
                <Link key={service.slug} href="/services" className="block transition hover:text-white">
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-white">Quick Links</h3>
            <div className="space-y-3 text-lg">
              {footerLinks.map((item) => (
                <Link key={item.href} href={item.href} className="block transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-white">Contact Us</h3>
            <div className="space-y-4 text-lg text-slate-400">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faPhone} className="mt-1 h-4 w-4 text-primary" />
                <div>
                  <div className="text-white">{site.phoneDisplay}</div>
                  <div>24/7 Emergency Line</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faEnvelope} className="mt-1 h-4 w-4 text-primary" />
                <div>{site.email}</div>
              </div>
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faLocationDot} className="mt-1 h-4 w-4 text-primary" />
                <div>{site.location}</div>
              </div>
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faClock} className="mt-1 h-4 w-4 text-primary" />
                <div>
                  <div>{site.hours[0]}</div>
                  <div>{site.hours[2]}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-base text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© 2026 {site.name}. All rights reserved.</div>
          <div>{site.highlights.join(" | ")}</div>
        </div>
      </Container>
    </footer>
  );
}
