import { cn } from "@/lib/utils";
import { FaStar } from "react-icons/fa";
import { useTranslation } from "react-i18next";

type StarRatingProps = {
    value: number;
    className?: string;
};

export function StarRating({ value, className }: StarRatingProps) {
    const { i18n } = useTranslation();
    const filled = Math.round(value);

    return (
        <span role="img" aria-label={`${value} / 5`} lang={i18n.resolvedLanguage} className={cn("inline-flex gap-0.5", className)}>
            {Array.from({ length: 5 }, (_, i) => (
                <FaStar key={i} aria-hidden="true" className={i < filled ? "text-amber-400" : "text-border"} />
            ))}
        </span>
    );
}
