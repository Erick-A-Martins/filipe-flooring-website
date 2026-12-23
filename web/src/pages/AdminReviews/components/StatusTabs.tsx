import type { AdminStats, ModerationStatus } from "@/types/moderation";
import { cn } from "@/lib/utils";

const tabs: { value: ModerationStatus; label: string }[] = [
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
];

type StatusTabsProps = {
    counts: Pick<AdminStats, ModerationStatus>;
    active: ModerationStatus;
    onChange: (status: ModerationStatus) => void;
};

export function StatusTabs({ counts, active, onChange }: StatusTabsProps) {
    return (
        <div role="group" aria-label="Filter by status" className="flex gap-1 overflow-x-auto border-b dark:border-brand-700 sm:gap-4 [scrollbar-width:none]">
            {tabs.map(({ value, label }) => {
                const isActive = value === active;

                return (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => onChange(value)}
                        className={cn(
                            "cursor-pointer -mb-px inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-base font-medium transition-colors",
                            isActive
                                ? "border-primary font-semibold text-brand-800 dark:border-wood dark:text-paper"
                                : "border-transparent text-gray-muted-200 hover:text-brand-800 dark:text-paper/60 dark:hover:text-wood",
                        )}
                    >
                        {label}
                        <span
                            className={cn(
                                "rounded-full px-2 py-0.5 text-sm tabular-nums",
                                isActive && value === "pending"
                                    ? "bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200"
                                    : "bg-muted dark:bg-brand-700 dark:text-paper/80"
                            )}
                        >
                            {counts[value]}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
