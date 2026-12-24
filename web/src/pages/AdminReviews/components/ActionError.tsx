import { useTranslation } from "react-i18next";

export function ActionError({ message, onDismiss }: { message: string; onDismiss: () => void }) {
    const { t } = useTranslation();
    return (
        <div
            role="alert"
            className="flex items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200 dark:bg-red-950/50 dark:text-red-200 dark:ring-red-800"
        >
            <p>{message}</p>
            <button type="button" onClick={onDismiss} className="font-semibold underline">
                {t("admin.dismiss")}
            </button>
        </div>
    );
}
