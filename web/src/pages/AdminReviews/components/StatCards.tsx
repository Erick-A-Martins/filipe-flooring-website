import type { AdminStats } from "@/types/moderation";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

export function StatCards({ stats }: { stats: AdminStats }) {
    const { t } = useTranslation();
    const cards = [
        { label: t("admin.statPending"), value: String(stats.pending), caption: t("admin.statPendingCaption"), highlight: true },
        { label: t("admin.statApproved"), value: String(stats.approved), caption: t("admin.statApprovedCaption") },
        { label: t("admin.statRejected"), value: String(stats.rejected), caption: t("admin.statRejectedCaption") },
        { label: t("admin.statAverage"), value: stats.average.toFixed(1), caption: t("admin.statAverageCaption") },
    ];

    return (
        <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none]
            sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 md:pb-0 xl:gap-5"
        >
            {cards.map(({ label, value, caption, highlight }) => (
                <li
                    key={label}
                    className={cn(
                        "min-w-40 shrink-0 snap-start rounded-2xl p-4 ring-1 md:min-w-0 md:p-6",
                        highlight ? "bg-amber-50 ring-amber-200 dark:bg-amber-950/40 dark:ring-amber-700/60" : "bg-white ring-black/5 dark:bg-brand-800 dark:ring-brand-700",
                    )}
                >
                    <p className="text-sm font-medium text-gray-muted-200 dark:text-paper/70">{label}</p>
                    <p className={cn("mt-1 text-4xl font-bold md:text-5xl", highlight ? "text-amber-700 dark:text-amber-300" : "text-brand-800 dark:text-paper")}>
                        {value}
                    </p>
                    <p className="mt-1 text-sm text-gray-muted-200 dark:text-paper/60">{caption}</p>
                </li>
            ))}
        </ul>
    );
}
