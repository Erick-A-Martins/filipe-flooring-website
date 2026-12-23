import type { ModerationStatus } from "@/types/moderation";
import { cn } from "@/lib/utils";

const styles: Record<ModerationStatus, string> = {
    pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200",
    approved: "bg-brand-500/15 text-brand-700 dark:bg-brand-500/20 dark:text-wood",
    rejected: "bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300",
};

const label: Record<ModerationStatus, string> = {
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
};

export function StatusBadge({ status, className }: { status: ModerationStatus; className?: string }) {
    return (
        <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
            styles[status], className
        )}>
            {label[status]}
        </span>
    );
}
