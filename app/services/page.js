import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { services } from "@/lib/content";
import { Container } from "@/components/layout/container";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { ServiceIcon } from "@/components/shared/service-icon";

export const metadata = {
  title: "Services | LutonPlumb"
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Expertise"
        title="Plumbing Services in Luton"
        description="Comprehensive plumbing solutions for homes and businesses across Luton, Dunstable, Harpenden and the wider Bedfordshire area."
      />

      <section className="py-24">
        <Container className="space-y-24">
          {services.map((service, index) => (
            <div key={service.slug} className="grid items-center gap-10 lg:grid-cols-2">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className={`mb-8 flex h-14 w-14 items-center justify-center rounded-2xl ${service.accent}`}>
                  <ServiceIcon icon={service.icon} className="h-5 w-5" />
                </div>
                <h2 className="text-5xl font-semibold text-ink md:text-6xl">{service.title}</h2>
                <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-500">{service.description}</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {service.checks.map((item) => (
                    <div key={item} className="flex items-center gap-3 text-lg text-ink">
                      <FontAwesomeIcon icon={faCircleCheck} className="h-4 w-4 text-primary" />
                      {item}
                    </div>
                  ))}
                </div>
                <Button href="/contact" className="mt-8 gap-3">
                  Book This Service
                  <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
                </Button>
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="overflow-hidden rounded-[32px] border border-stroke shadow-soft">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={900}
                    height={640}
                    className="h-[420px] w-full object-cover md:h-[520px]"
                  />
                </div>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <CtaBanner
        title="Ready to Get Started?"
        description="Get a free, no-obligation quote for any plumbing service."
      />
    </>
  );
}
