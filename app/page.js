import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faClock,
  faPhone,
  faShieldHalved,
  faStar,
  faSterlingSign,
  faUserGroup,
  faWrench
} from "@fortawesome/free-solid-svg-icons";
import { services, reviews, site } from "@/lib/content";
import { Container } from "@/components/layout/container";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/shared/service-card";
import { LutonMapShell } from "@/components/shared/luton-map-shell";
import { ReviewCard } from "@/components/shared/review-card";

const benefits = [
  {
    icon: faShieldHalved,
    title: "Gas Safe Registered",
    description: "All our engineers are fully qualified and Gas Safe registered for your peace of mind."
  },
  {
    icon: faClock,
    title: "24/7 Emergency Service",
    description: "Round-the-clock emergency call-out available across Luton and Bedfordshire."
  },
  {
    icon: faStar,
    title: "15+ Years Experience",
    description: "Over a decade and a half of trusted plumbing expertise in the local community."
  },
  {
    icon: faSterlingSign,
    title: "Competitive Pricing",
    description: "Transparent, fair pricing with no hidden charges. Free quotes on all work."
  },
  {
    icon: faUserGroup,
    title: "Fully Insured",
    description: "Complete public liability insurance for your protection and confidence."
  },
  {
    icon: faWrench,
    title: "Guaranteed Work",
    description: "All our work comes with a guarantee, so you can be sure of lasting quality."
  }
];

const heroStats = [
  { icon: faClock, title: "24/7", subtitle: "Emergency Call-Out" },
  { icon: faShieldHalved, title: "15+ Years", subtitle: "Experience" },
  { icon: faStar, title: "4.9/5", subtitle: "Customer Rating" }
];

export default function HomePage() {
  return (
    <>
      <section className="bg-hero-grid bg-cover bg-center py-20 text-white md:py-28">
        <Container className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Gas Safe Registered - Luton, Bedfordshire
            </div>
            <h1 className="mt-8 font-sans text-6xl font-bold leading-[1.02] md:text-8xl">
              Expert Plumbing
              <br />
              <span className="text-primary">Services in Luton</span>
            </h1>
            <p className="mt-8 max-w-2xl text-2xl leading-10 text-slate-300">
              Trusted local plumbers serving Luton and surrounding Bedfordshire areas. From emergency repairs to full bathroom installations, we&apos;re here when you need us.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/contact">Book a Plumber</Button>
              <Button href={`tel:${site.phoneHref}`} variant="ghost" className="gap-3 border-white/20">
                <FontAwesomeIcon icon={faPhone} className="h-4 w-4" />
                {site.phoneDisplay}
              </Button>
            </div>
            <div className="mt-12 grid gap-6 border-t border-white/10 pt-10 md:grid-cols-3">
              {heroStats.map((item) => (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <FontAwesomeIcon icon={item.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-semibold">{item.title}</div>
                    <div className="text-slate-400">{item.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 shadow-soft">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-black/40" />
              <Image
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80"
                alt="Plumber working under sink"
                width={900}
                height={1100}
                className="h-[760px] w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="space-y-16">
          <SectionHeading
            eyebrow="What We Offer"
            title="Professional Plumbing Services"
            description="From quick repairs to complete installations, our qualified plumbers deliver reliable solutions for every plumbing need in Luton."
          />
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="flex justify-center">
            <Button href="/services" variant="secondary" className="gap-3">
              View All Services
              <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="space-y-14">
          <SectionHeading eyebrow="Why Us" title="Why Choose LutonPlumb?" />
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {benefits.map((item) => (
              <div key={item.title} className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <FontAwesomeIcon icon={item.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-lg leading-8 text-slate-500">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="space-y-16">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Customers Say"
            description="Don&apos;t just take our word for it - hear from our satisfied customers across Luton."
          />
          <div className="grid gap-8 xl:grid-cols-3">
            {reviews.slice(0, 3).map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
          <div className="flex justify-center">
            <Button href="/reviews" variant="secondary" className="gap-3">
              Read More Reviews
              <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="space-y-14">
          <SectionHeading
            eyebrow="Service Coverage"
            title="We Cover All of Luton"
            description="LutonPlumb provides plumbing services across all Luton postcodes - LU1, LU2, LU3 and LU4. Fast response times guaranteed throughout the area."
          />
          <div className="grid gap-8 xl:grid-cols-[1.4fr_0.6fr]">
            <LutonMapShell />
            <div className="rounded-[28px] border border-stroke bg-white p-8 shadow-soft">
              <h3 className="text-3xl font-semibold text-ink">Areas We Serve</h3>
              <p className="mt-2 text-lg text-slate-500">All Luton postcodes covered, 7 days a week.</p>
              <div className="mt-6 space-y-5">
                {site.serviceAreas.map((area) => (
                  <div key={area.postcode} className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                      <FontAwesomeIcon icon={faShieldHalved} className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xl font-semibold text-ink">{area.postcode}</div>
                      <div className="text-base text-slate-500">{area.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 space-y-3 border-t border-stroke pt-6 text-lg text-slate-600">
                <div>Emergency call-outs 24/7</div>
                <div>60-min response time</div>
                <div>No call-out charge</div>
              </div>
              <Button href={`tel:${site.phoneHref}`} className="mt-8 w-full">
                Call Now: {site.phoneDisplay}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Need a Plumber in Luton?"
        description="Whether it's an emergency or a planned project, our expert team is ready to help. Get a free quote today - no obligation."
      />
    </>
  );
}
