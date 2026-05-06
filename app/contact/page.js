import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { site } from "@/lib/content";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/sections/page-hero";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/shared/contact-form";

const contactBlocks = [
  {
    icon: faPhone,
    title: "Phone",
    headline: site.phoneDisplay,
    detail: "Available 24/7 for emergencies"
  },
  {
    icon: faEnvelope,
    title: "Email",
    headline: site.email,
    detail: "We reply within 2 hours"
  },
  {
    icon: faLocationDot,
    title: "Location",
    headline: site.location,
    detail: "Serving Luton, Dunstable, Harpenden & surrounds"
  },
  {
    icon: faClock,
    title: "Opening Hours",
    headline: "Monday - Friday: 8:00am - 6:00pm",
    detail: "Saturday: 9:00am - 2:00pm | Sunday: Emergency only"
  }
];

export const metadata = {
  title: "Contact | LutonPlumb"
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        description="Have a question or need a quote? We&apos;d love to hear from you. Reach out and we&apos;ll respond promptly."
      />
      <section className="py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="p-8 md:p-10">
            <h2 className="text-4xl font-semibold text-ink">Send Us a Message</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Card>
          <div>
            <h2 className="text-4xl font-semibold text-ink">Contact Details</h2>
            <div className="mt-8 space-y-8">
              {contactBlocks.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <FontAwesomeIcon icon={item.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-lg text-ink">{item.title}</div>
                    <div className="text-4xl font-semibold text-primary">{item.headline}</div>
                    <div className="mt-2 text-lg leading-8 text-slate-500">{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
