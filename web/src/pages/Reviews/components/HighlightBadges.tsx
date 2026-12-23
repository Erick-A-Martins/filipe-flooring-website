import { reviewHighlights } from "@/data/reviewHighlights";

export function HighlightBadges() {
    return (
        <ul className="flex flex-wrap gap-2 xl:hidden">
            {reviewHighlights.map(({ short, icon: Icon }) => (
                <li
                    key={short}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/10 px-3 py-1.5 text-sm font-semibold text-brand-700 dark:bg-brand-500/20 dark:text-wood"
                >
                    <Icon className="size-4" aria-hidden="true" />
                    {short}
                </li>
            ))}
        </ul>
    );
}
