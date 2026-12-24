import { lvpColors, type LvpTone, toneInfo } from "@/data/lvpColors";
import { useColumns } from "@/hooks/useColumns";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ColorCard } from "@/pages/Materials/components/ColorCard";
import { Button } from "@/components/ui/button";
import { LuChevronDown } from "react-icons/lu";
import { FeaturesCard, SectionHeader } from "@/components";
import { features } from "@/pages/Materials/data";
import { useTranslation } from "react-i18next";

const INITIAL_ROWS = 3;
const STEP_ROWS = 3;

type ToneFilter = LvpTone | "all";

const filters: { value: ToneFilter; labelKey: string; dot?: string }[] = [
    { value: "all", labelKey: "materials.all" },
    ...(Object.entries(toneInfo) as [LvpTone, (typeof toneInfo)[LvpTone]][]).map(
        ([value, { dot }]) => ({ value, labelKey: `materials.${value}`, dot }),
    ),
];

export function LvpColors() {
    const { t } = useTranslation();
    const columns = useColumns();
    const [tone, setTone] = useState<ToneFilter>("all");
    const [rows, setRows] = useState(INITIAL_ROWS);

    const filtered = tone === "all" ? lvpColors : lvpColors.filter((c) => c.tone === tone);
    const shown = filtered.slice(0, columns * rows);
    const hasMore = shown.length < filtered.length;

    function changeTone(next: ToneFilter) {
        setTone(next);
        setRows(INITIAL_ROWS);
    }

    return (
        <section aria-labelledby="lvp-colors-title" className="py-12 px-6">

            <SectionHeader
                title={t("materials.title")}
                description={t("materials.description")}
                className="flex flex-col gap-3 text-center"
            />

            <FeaturesCard
                className="mx-auto w-full max-w-[1400px] pt-12 md:px-10"
                features={features.map(({ id, icon, titleKey, descriptionKey }) => ({
                    id,
                    icon,
                    title: t(titleKey),
                    description: t(descriptionKey),
                }))}
            />

            <div
                role="group"
                aria-label={t("materials.filterLabel")}
                className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none]
                    sm:mx-0 sm:mt-8 sm:justify-center sm:overflow-visible sm:px-0"
            >
                {filters.map(({ value, labelKey, dot }) => (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={tone === value}
                        onClick={() => changeTone(value)}
                        className={cn(
                            "cursor-pointer inline-flex h-10 shrink-0 items-center gap-2 rounded-full border-[1.5px] px-5 text-[15px] font-medium transition-colors",
                            tone === value
                                ? "border-brand-700 bg-brand-700 text-white dark:border-brand-400 dark:bg-brand-500 dark:text-brand-900 dark:hover:border-brand-500 dark:hover:bg-brand-700 dark:hover:text-white"
                                : "bg-white hover:border-primary dark:border-brand-700 dark:bg-brand-800 dark:text-paper dark:hover:border-wood dark:hover:bg-brand-700",
                        )}
                    >
                        {dot && (
                            <span
                                aria-hidden="true"
                                className="size-3 rounded-full border border-black/20"
                                style={{ background: dot }}
                            />
                        )}
                        {t(labelKey)}
                    </button>
                ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5 lg:gap-4.5">
                {shown.map((color) => (
                    <ColorCard key={color.id} color={color} />
                ))}
            </div>

            <div className="mt-9 text-center">
                <p aria-live="polite" className="text-[15px] text-gray-muted-200 dark:text-paper/70">
                    {t("materials.showing", { shown: shown.length, total: filtered.length })}
                </p>

                <div aria-hidden="true" className="mx-auto mt-3 h-1.5 w-60 overflow-hidden rounded-full bg-border dark:bg-brand-700">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-800 to-brand-400 transition-[width] duration-300 dark:from-brand-500 dark:to-wood"
                        style={{ width: `${(shown.length / filtered.length) * 100}%` }}
                    />
                </div>

                {hasMore && (
                    <Button
                        variant="outline"
                        size="lg"
                        className="mt-5 dark:border-brand-500/50 dark:bg-brand-800 dark:text-paper dark:hover:bg-brand-700 dark:hover:text-white"
                        onClick={() => setRows((r) => r + STEP_ROWS)}
                    >
                        {t("materials.showMore")} <LuChevronDown />
                    </Button>
                )}
            </div>
        </section>
    );
}
