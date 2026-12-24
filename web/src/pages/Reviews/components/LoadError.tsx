import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

export function LoadError({ onRetry }: { onRetry: () => void }) {
    const { t } = useTranslation();
    return (
        <div role="alert" className="rounded-2xl bg-white p-8 text-center ring-1 ring-black/5 dark:bg-brand-800 dark:ring-brand-700">
            <p className="font-semibold text-brand-800 dark:text-wood">{t("reviews.loadError")}</p>
            <p className="mt-1 text-sm text-gray-muted-200 dark:text-paper/70">{t("reviews.loadErrorDescription")}</p>
            <Button variant="outline" className="mt-4 dark:border-wood/60 dark:text-wood dark:hover:bg-brand-700 dark:hover:text-white" onClick={onRetry}>
                {t("reviews.tryAgain")}
            </Button>
        </div>
    );
}
