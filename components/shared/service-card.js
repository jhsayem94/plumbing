import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { ServiceIcon } from "@/components/shared/service-icon";
import { Card } from "@/components/ui/card";

export function ServiceCard({ service }) {
  return (
    <Card className="h-full p-8">
      <div className={`mb-8 flex h-14 w-14 items-center justify-center rounded-2xl ${service.accent}`}>
        <ServiceIcon icon={service.icon} className="h-5 w-5" />
      </div>
      <h3 className="text-3xl font-semibold text-ink">{service.title}</h3>
      <p className="mt-4 text-lg leading-8 text-slate-500">{service.summary}</p>
      <Link href="/services" className="mt-8 inline-flex items-center gap-3 text-lg font-semibold text-primary">
        View Service
        <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
      </Link>
    </Card>
  );
}
