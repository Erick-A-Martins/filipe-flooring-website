import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { LuCheck, LuX } from "react-icons/lu";
import { useTranslation } from "react-i18next";

type BulkActionBarProps = {
    selectedCount: number;
    total: number;
    onToggleAll: (checked: boolean) => void;
    onApprove?: () => void;
    onReject?: () => void;
    busy?: boolean;
};

export function BulkActionBar({ selectedCount, total, onToggleAll, onApprove, onReject, busy = false }: BulkActionBarProps) {
    const { t } = useTranslation();
    if (selectedCount === 0 ) return null;

    return (
        <div
            role="region"
            aria-label={t("admin.bulkActions")}
            className="hidden items-center gap-3 rounded-xl bg-brand-800 px-4 py-3 text-white dark:bg-brand-700 dark:ring-1 dark:ring-brand-500/40 md:flex"
        >
            <Checkbox
                checked={selectedCount === total}
                indeterminate={selectedCount < total}
                onCheckedChange={(checked) => onToggleAll(checked)}
                aria-label={t("admin.selectAll")}
                className="border-white/60"
            />
            <p aria-live="polite" className="font-medium">{selectedCount} {t("admin.selected")}</p>

            <div className="ml-auto flex gap-3">
                <Button
                    className="bg-lime-400 text-brand-900 hover:bg-lime-300 dark:bg-brand-500 dark:text-brand-900 dark:hover:bg-brand-400"
                    onClick={onApprove}
                    disabled={busy}
                >
                    <LuCheck /> {t("admin.approveSelected")}
                </Button>

                <Button
                    variant="outline"
                    className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white dark:border-brand-400/50 dark:text-paper dark:hover:bg-brand-800 dark:hover:text-white"
                    onClick={onReject}
                    disabled={busy}
                >
                    <LuX /> {t("admin.rejectSelected")}
                </Button>
            </div>
        </div>
    );
}
