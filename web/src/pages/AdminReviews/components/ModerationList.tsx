import type { AdminReview, ModerationAction, ModerationStatus } from "@/types/moderation";
import { LuCircleCheck } from "react-icons/lu";
import { ModerationCard } from "@/pages/AdminReviews/components/ModerationCard";
import { useTranslation } from "react-i18next";

type ModerationListProps = {
    reviews: AdminReview[];
    status: ModerationStatus;
    selectedIds: Set<string>;
    busyIds: Set<string>;
    onSelect: (id: string, checked: boolean) => void;
    onAction?: (action: ModerationAction, id: string) => void;
};

export function ModerationList({ reviews, status, selectedIds, busyIds, onSelect, onAction }: ModerationListProps) {
    const { t } = useTranslation();
    if (reviews.length === 0) {
        return (
            <div className="flex flex-col items-center gap-2 rounded-2xl bg-white py-14 text-center ring-1 ring-black/5 dark:bg-brand-800 dark:ring-brand-700">
                <LuCircleCheck className="size-8 text-primary dark:text-wood" aria-hidden="true" />
                <p className="text-gray-muted-200 dark:text-paper/70">{t(`admin.empty${status[0].toUpperCase()}${status.slice(1)}`)}</p>
            </div>
        );
    }

    return (
        <>
            <ul className="space-y-3 md:space-y-4">
                {reviews.map((review) => (
                    <li key={review.id}>
                        <ModerationCard
                            review={review}
                            selectable={status === "pending"}
                            selected={selectedIds.has(review.id)}
                            busy={busyIds.has(review.id)}
                            onSelect={(checked) => onSelect(review.id, checked)}
                            onAction={onAction}
                        />
                    </li>
                ))}
            </ul>

            <p className="mt-4 text-sm text-gray-muted-200 dark:text-paper/60">
                {t("admin.policyNote")}
            </p>
        </>
    );
}
