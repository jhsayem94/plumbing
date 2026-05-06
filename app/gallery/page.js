import { gallery } from "@/lib/content";
import { Container } from "@/components/layout/container";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { GalleryFilter } from "@/components/shared/gallery-filter";

export const metadata = {
  title: "Gallery | LutonPlumb"
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Before & After Gallery"
        description="See the transformation for yourself. Drag the slider on any project to reveal the before and after side by side."
      />
      <section className="py-24">
        <Container>
          <GalleryFilter items={gallery} />
        </Container>
      </section>
      <CtaBanner title="Like What You See?" description="We'd love to transform your home too. Get in touch for a free, no-obligation quote." compact />
    </>
  );
}
