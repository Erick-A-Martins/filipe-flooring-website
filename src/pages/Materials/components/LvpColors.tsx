import { lvpColors, type LvpTone, toneInfo } from "@/data/lvpColors.ts";
import { useColumns } from "@/hooks/useColumns.ts";
import { useState } from "react";
import { cn } from "@/lib/utils.ts";
import { ColorCard } from "@/pages/Materials/components/ColorCard.tsx";
import { Button } from "@/components/ui/button.tsx";
import { LuChevronDown } from "react-icons/lu";

const INITIAL_ROWS = 3;
const STEP_ROWS = 3;

type ToneFilter = LvpTone | "all";

const filters: { value: ToneFilter; label: string; dot?: string }[] = [
    { value: "all", label: "All" },
    ...(Object.entries(toneInfo) as [LvpTone, (typeof toneInfo)[LvpTone]][]).map(
        ([value, { label, dot }]) => ({ value, label, dot }),
    ),
];

export function LvpColors() {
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
        <section aria-labelledby="lvp-colors-title" className="py-12 px-5">
            <div className="text-center">
                <h2 id="lvp-colors-title" className="text-3xl font-semibold text-brand-800 lg:text-4xl">
                    Our LVP Colors
                </h2>

                <p className="mt-2 text-muted-foreground lg:text-lg">
                    Explore our selection of premium LVP flooring. More colors available upon request.
                </p>

                <div className="mt-4 flex items-center justify-center gap-2">
                    <span className="flex bg-brand-500 w-[30px] h-[3px] rounded-full"></span>
                    <span className="flex bg-wood w-[15px] h-[3px] rounded-full"></span>
                </div>
            </div>

            <div
                role="group"
                aria-label="Filter colors by tone"
                className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none]
                    sm:mx-0 sm:mt-8 sm:justify-center sm:overflow-visible sm:px-0"
            >
                {filters.map(({ value, label, dot }) => (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={tone === value}
                        onClick={() => changeTone(value)}
                        className={cn(
                            "cursor-pointer inline-flex h-10 shrink-0 items-center gap-2 rounded-full border-[1.5px] px-5 text-[15px] font-medium transition-colors",
                            tone === value ? "border-brand-700 bg-brand-700 text-white" : "bg-white hover:border-primary",
                        )}
                    >
                        {dot && (
                            <span
                                aria-hidden="true"
                                className="size-3 rounded-full border border-black/20"
                                style={{ background: dot }}
                            />
                        )}
                        {label}
                    </button>
                ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5 lg:gap-4.5">
                {shown.map((color) => (
                    <ColorCard key={color.id} color={color} />
                ))}
            </div>

            <div className="mt-9 text-center">
                <p aria-live="polite" className="text-[15px] text-muted-foreground">
                    Showing <b className="text-brand-800">{shown.length}</b> of {filtered.length} colors
                </p>

                <div aria-hidden="true" className="mx-auto mt-3 h-1.5 w-60 overflow-hidden rounded-full bg-border">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-wood transition-[width] duration-300"
                        style={{ width: `${(shown.length / filtered.length) * 100}%` }}
                    />
                </div>

                {hasMore && (
                    <Button
                        variant="outline"
                        size="lg"
                        className="mt-5"
                        onClick={() => setRows((r) => r + STEP_ROWS)}
                    >
                        Show more colors <LuChevronDown />
                    </Button>
                )}
            </div>
        </section>
    );
}
