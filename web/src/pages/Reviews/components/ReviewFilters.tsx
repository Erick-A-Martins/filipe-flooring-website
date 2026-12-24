import type { ReviewFilter, ReviewFilterValue } from "@/types/review";
import { FaStar } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

type ReviewFiltersProps = {
    filters: ReviewFilter[];
    active: ReviewFilterValue;
    onChange?: (value: ReviewFilterValue) => void;
};

export function ReviewFilters({ filters, active, onChange }: ReviewFiltersProps) {
    const { t } = useTranslation();
    return (
        <div
            role="group"
            aria-label={t("reviews.filterLabel")}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]
                sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
            {filters.map(({ value, label, star, count }) => {
                const isActive = value === active;

                return (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => onChange?.(value)}
                        className={cn(
                            "cursor-pointer inline-flex h-10 shrink-0 items-center gap-1 rounded-full border px-4 text-sm font-medium transition-colors",
                            isActive
                                ? "border-brand-700 bg-brand-700 text-white dark:border-brand-400 dark:bg-brand-500 dark:text-brand-900 dark:hover:border-brand-500 dark:hover:bg-brand-700 dark:hover:text-white"
                                : "bg-white text-gray-muted-200 hover:border-primary dark:border-brand-700 dark:bg-brand-800 dark:text-paper/75 dark:hover:border-wood dark:hover:bg-brand-700 dark:hover:text-white",
                        )}
                    >
                        {label}
                        {star && <FaStar className={cn("size-3", isActive ? "text-amber-300" : "text-amber-400")} aria-hidden="true" />}
                        <span className="opacity-60 pl-2.5">{count}</span>
                    </button>
                );
            })}
        </div>
    );
}
