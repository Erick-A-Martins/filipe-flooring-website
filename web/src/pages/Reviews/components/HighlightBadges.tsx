import { reviewHighlights } from "@/data/reviewHighlights";
import { useTranslation } from "react-i18next";

export function HighlightBadges() {
    const { t } = useTranslation();
    return (
        <ul className="flex flex-wrap gap-2 xl:hidden">
            {reviewHighlights.map(({ shortKey, icon: Icon }) => (
                <li
                    key={shortKey}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/10 px-3 py-1.5 text-sm font-semibold text-brand-700 dark:bg-brand-500/20 dark:text-wood"
                >
                    <Icon className="size-4" aria-hidden="true" />
                    {t(shortKey)}
                </li>
            ))}
        </ul>
    );
}
