import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { reviews } from "@/lib/content";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/sections/page-hero";
import { ReviewCard } from "@/components/shared/review-card";

const average = (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);

export const metadata = {
  title: "Reviews | LutonPlumb"
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Customer Reviews" title="What Luton Says About Us">
        <div className="flex items-center justify-center gap-4 text-2xl text-white">
          <div className="flex items-center gap-1 text-amber-400">
            {Array.from({ length: 5 }).map((_, index) => (
              <FontAwesomeIcon key={index} icon={faStar} className="h-5 w-5" />
            ))}
          </div>
          <span className="text-4xl font-semibold">{average}</span>
          <span className="text-xl text-slate-400">({reviews.length} reviews)</span>
        </div>
      </PageHero>
      <section className="py-24">
        <Container className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={`${review.name}-${review.location}`} review={review} />
          ))}
        </Container>
      </section>
    </>
  );
}
