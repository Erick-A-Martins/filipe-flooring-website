import type { Review } from "@/types/review";
import { StarRating } from "@/pages/Reviews/components/StarRating";
import { FaQuoteRight } from "react-icons/fa";

export function ReviewCard({ review }: { review: Review }) {
    return (
        <figure className="flex h-full flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 dark:bg-brand-800 dark:shadow-brand-900/40 dark:ring-brand-700 sm:p-6">
            <div className="flex items-center justify-between">
                <StarRating value={review.rating} className="text-lg" />
                <FaQuoteRight aria-hidden="true" className="size-6 text-green-translucent dark:text-wood/50" />
            </div>

            <blockquote className="mt-4 mb-5 leading-relaxed text-gray-muted-200 dark:text-paper">
                <p>{review.text}</p>
            </blockquote>

            <figcaption className="mt-auto border-t pt-4 font-semibold text-brand-800 dark:border-brand-700 dark:text-wood">
                {review.name}
            </figcaption>
        </figure>
    );
}
