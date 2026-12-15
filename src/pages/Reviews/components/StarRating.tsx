import { cn } from "@/lib/utils.ts";
import { FaStar } from "react-icons/fa";

type StarRatingProps = {
    value: number;
    className?: string;
};

export function StarRating({ value, className }: StarRatingProps) {
    const filled = Math.round(value);

    return (
        <span role="img" aria-label={`Rated ${value} out of 5`} className={cn("inline-flex gap-0.5", className)}>
            {Array.from({ length: 5 }, (_, i) => (
                <FaStar key={i} aria-hidden="true" className={i < filled ? "text-amber-400" : "text-border"} />
            ))}
        </span>
    );
}
