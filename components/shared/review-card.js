import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faQuoteRight, faShieldHeart } from "@fortawesome/free-solid-svg-icons";
import { Card } from "@/components/ui/card";
import { RatingStars } from "@/components/shared/rating-stars";

export function ReviewCard({ review }) {
  return (
    <Card className="h-full p-8">
      <div className="flex items-start justify-between">
        <RatingStars rating={review.rating} />
        <FontAwesomeIcon icon={faQuoteRight} className="h-8 w-8 text-slate-200" />
      </div>
      <p className="mt-6 text-xl leading-9 text-ink">"{review.quote}"</p>
      <div className="mt-8 border-t border-stroke pt-6">
        <div className="text-2xl font-semibold text-ink">{review.name}</div>
        <div className="mt-1 text-lg text-slate-500">{review.service}</div>
        <div className="mt-4 flex items-center justify-between text-base text-slate-500">
          <span className="flex items-center gap-2">
            <FontAwesomeIcon icon={faLocationDot} className="h-4 w-4 text-slate-400" />
            {review.location}
          </span>
          <FontAwesomeIcon icon={faShieldHeart} className="h-4 w-4 text-emerald-500" />
        </div>
      </div>
    </Card>
  );
}
