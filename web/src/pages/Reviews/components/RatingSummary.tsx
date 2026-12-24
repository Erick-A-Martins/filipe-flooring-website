import type { Rating, ReviewStats } from "@/types/review";
import { Button } from "@/components/ui/button";
import { LuPenLine } from "react-icons/lu";
import { StarRating } from "@/pages/Reviews/components/StarRating";
import { FaStar } from "react-icons/fa";
import { reviewHighlights } from "@/data/reviewHighlights";
import { useTranslation } from "react-i18next";

const RATINGS: Rating[] = [5, 4, 3, 2, 1];

type RatingSummaryProps = {
    stats: ReviewStats;
    onLeaveReview: () => void;
};

export function RatingSummary({ stats, onLeaveReview }: RatingSummaryProps) {
    const { t } = useTranslation();
    const { average, total, distribution } = stats;

    return (
        <aside
            aria-label={t("reviews.summary")}
            className="rounded-3xl bg-white p-5 shadow-md ring-1 ring-black/5 dark:bg-brand-800 dark:shadow-brand-900/40 dark:ring-brand-700 sm:p-6 xl:sticky xl:top-28 xl:p-7"
        >
            <div className="flex items-center gap-5 sm:gap-10 xl:flex-col xl:items-stretch xl:gap-6">
                <div className="shrink-0 text-center xl:flex xl:items-center xl:gap-3 xl:text-left">
                    <p className="text-6xl leading-none font-bold text-brand-800 dark:text-white xl:text-7xl">
                        {average.toFixed(1)}
                    </p>

                    <div className="mt-2 xl:mt-0">
                        <StarRating value={average} className="text-sm xl:text-lg" />
                        <p className="mt-1 text-sm text-gray-muted-200 dark:text-paper/70">
                            <span className="xl:hidden">{total} {t("reviews.reviews")}</span>
                            <span className="hidden xl:inline">{t("reviews.basedOn", { count: total })}</span>
                        </p>
                    </div>
                </div>

                <ul className="min-w-0 flex-1 space-y-2.5 sm:max-w-md xl:max-w-none">
                    {RATINGS.map((n) => {
                        const count = distribution[n];
                        const pct = total ? (count / total) * 100 : 0;

                        return (
                            <li key={n} className="flex items-center gap-2 text-sm text-gray-muted-200 dark:text-paper/70">
                                <span className="sr-only">{t("reviews.starsCount", { stars: n, count })}</span>
                                <span aria-hidden="true" className="flex w-8 shrink-0 items-center gap-1">
                                    {n}
                                    <FaStar className="size-3 text-amber-400" />
                                </span>
                                <span aria-hidden="true" className="h-2 flex-1 overflow-hidden rounded-full bg-green-translucent dark:bg-brand-900">
                                    <span
                                        className="block h-full rounded-full bg-gradient-to-r from-brand-700 to-brand-500 dark:from-brand-500 dark:to-wood"
                                        style={{ width: `${count > 0 ? Math.max(pct, 2) : 0}%` }}
                                    />
                                </span>
                                <span aria-hidden="true" className="w-6 text-right tabular-nums">{count}</span>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/*Visualizacao em desktop*/}
            <ul className="mt-6 hidden divide-y border-t dark:divide-brand-700 dark:border-brand-700 xl:block">
                {reviewHighlights.map(({ labelKey, icon: Icon }) => (
                    <li key={labelKey} className="flex items-center gap-3 py-3.5 font-medium text-brand-800 dark:text-paper">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-700 dark:bg-brand-500/20 dark:text-wood">
                            <Icon className="size-5" aria-hidden="true" />
                        </span>
                        {t(labelKey)}
                    </li>
                ))}
            </ul>

            <Button size="lg" className="mt-2 hidden w-full dark:bg-white dark:text-brand-900 dark:hover:bg-paper xl:flex" onClick={onLeaveReview}>
                <LuPenLine /> {t("reviews.leaveReview")}
            </Button>
        </aside>
    );
}
