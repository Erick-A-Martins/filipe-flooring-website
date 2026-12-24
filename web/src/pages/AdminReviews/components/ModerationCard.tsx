import type { AdminReview, ModerationAction } from "@/types/moderation";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { StarRating } from "@/pages/Reviews/components";
import { StatusBadge } from "@/pages/AdminReviews/components/StatusBadge";
import { expiresIn, timeAgo } from "@/lib/time";
import { Button } from "@/components/ui/button";
import { LuCheck, LuRotateCcw, LuX } from "react-icons/lu";
import { useTranslation } from "react-i18next";

const accent = {
    pending: "border-l-amber-400",
    approved: "border-l-primary dark:border-l-brand-400",
    rejected: "border-l-red-300 dark:border-l-red-400",
} as const;

type ModerationCardProps = {
    review: AdminReview;
    selectable?: boolean;
    selected?: boolean;
    busy?: boolean;
    onSelect?: (checked: boolean) => void;
    onAction?: (action: ModerationAction, id: string) => void;
};

export function ModerationCard({ review, selectable = false, selected = false, onSelect, onAction, busy = false }: ModerationCardProps) {
    const { t } = useTranslation();
    const { id, name, rating, text, createdAt, status } = review;

    return (
        <article
            aria-busy={busy}
            className={cn(
                "flex flex-col gap-4 rounded-2xl border-l-4 bg-white p-4 shadow-sm ring-1 ring-black/5 dark:bg-brand-800 dark:shadow-brand-900/40 dark:ring-brand-700 md:flex-row md:items-start md:gap-4 md:p-5",
                accent[status],
                selected && "bg-lime-50/70 ring-primary/30 dark:bg-brand-700 dark:ring-brand-400/50",
                busy && 'opacity-60',
            )}
        >
            {selectable && (
                <Checkbox
                    checked={selected}
                    disabled={busy}
                    onCheckedChange={(checked) => onSelect?.(checked === true)}
                    aria-label={t("admin.selectReviewBy", { name })}
                    className="mt-1 hidden md:flex"
                />
            )}

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <StarRating value={rating} className="order-1 text-lg" />
                    <StatusBadge status={status} className="order-2 ml-auto md:order-3 md:ml-0" />
                    <h3 className="order-3 basis-full text-lg font-bold text-brand-800 dark:text-paper md:order-2 md:basis-auto">{name}</h3>
                    <time dateTime={createdAt} className="order-4 basis-full text-sm text-gray-muted-200 dark:text-paper/60 md:hidden">
                        {timeAgo(createdAt)}
                    </time>
                </div>

                <p className="mt-2 leading-relaxed text-gray-muted-200/80 dark:text-paper/80">{text}</p>

                {status === "rejected" && review.expiresAt !== undefined && (
                    <p className="mt-2 text-sm text-gray-muted-200 dark:text-paper/60">{expiresIn(review.expiresAt)}</p>
                )}
            </div>

            <div className="flex flex-col gap-3 md:items-end">
                <time dateTime={createdAt} className="hidden text-sm text-gray-muted-200 dark:text-paper/60 md:block">
                    {timeAgo(createdAt)}
                </time>

                <div className="grid grid-cols-2 gap-3 md:flex">
                    {status === "pending" && (
                        <>
                            <Button
                                className="h-11 md:h-10"
                                onClick={() => onAction?.("approve", id)}
                                disabled={busy}
                            >
                                <LuCheck /> {t("admin.approve")}
                            </Button>
                            <Button
                                variant="outline"
                                className="h-11 border-destructive/30 text-destructive hover:bg-destructive/5 hover:text-destructive dark:border-red-400/30 dark:text-red-300 dark:hover:bg-red-950/40 dark:hover:text-red-200 md:h-10"
                                onClick={() => onAction?.("reject", id)}
                                disabled={busy}
                            >
                                <LuX /> {t("admin.reject")}
                            </Button>
                        </>
                    )}

                    {status === "approved" && (
                        <Button
                            variant="outline"
                            className="col-span-2 h-11 border-destructive/30 text-destructive hover:bg-destructive/5 hover:text-destructive dark:border-red-400/30 dark:text-red-300 dark:hover:bg-red-950/40 dark:hover:text-red-200 md:col-span-1 md:h-10"
                            onClick={() => onAction?.("reject", id)}
                            disabled={busy}
                        >
                            <LuX /> {t("admin.hide")}
                        </Button>
                    )}

                    {status === "rejected" && (
                        <Button
                            variant="outline"
                            className="col-span-2 h-11 dark:border-brand-500/50 dark:text-paper dark:hover:bg-brand-700 md:col-span-1 md:h-10"
                            onClick={() => onAction?.("restore", id)}
                            disabled={busy}
                        >
                            <LuRotateCcw /> {t("admin.restore")}
                        </Button>
                    )}
                </div>
            </div>
        </article>
    );
}
