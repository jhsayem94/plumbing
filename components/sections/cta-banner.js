import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faPhone } from "@fortawesome/free-solid-svg-icons";
import { site } from "@/lib/content";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function CtaBanner({ title, description, compact = false }) {
  return (
    <section className={compact ? "py-10" : "py-16"}>
      <Container>
        <div className="rounded-[32px] bg-primary px-8 py-14 text-center text-white shadow-soft">
          <h2 className="font-serif text-4xl md:text-6xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-xl leading-9 text-blue-100">{description}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="secondary" className="gap-3">
              Book Online
              <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
            </Button>
            <Button href={`tel:${site.phoneHref}`} variant="ghost" className="gap-3 border-white/30">
              <FontAwesomeIcon icon={faPhone} className="h-4 w-4" />
              {site.phoneDisplay}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
