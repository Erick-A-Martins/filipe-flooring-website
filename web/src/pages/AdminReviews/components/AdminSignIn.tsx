
import { Button } from "@/components/ui/button";
import { LuLoader, LuLock } from "react-icons/lu";
import { logo } from "@/assets/images";
import { useTranslation } from "react-i18next";

function Screen({ children }: { children: React.ReactNode }) {
    return (
        <main className="grid min-h-svh place-items-center bg-paper p-5 dark:bg-brand-900">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-black/5 dark:bg-brand-800 dark:shadow-brand-900/50 dark:ring-brand-700">
                <img src={logo} alt="Filipe Flooring" className="mx-auto size-20" />
                {children}
            </div>
        </main>
    );
}

export function AdminSignIn({ onSignIn }: { onSignIn?: () => void }) {
    const { t } = useTranslation();
    return (
        <Screen>
            <h1 className="mt-5 text-2xl font-bold text-brand-800 dark:text-paper">{t("admin.signInTitle")}</h1>
            <p className="mt-2 text-gray-muted-200 dark:text-paper/70">{t("admin.signInDescription")}</p>
            <Button size="lg" className="mt-6 w-full dark:bg-wood dark:text-brand-900 dark:hover:bg-wood/90" onClick={onSignIn}>
                <LuLock /> {t("admin.signInTitle")}
            </Button>
            <p className="mt-4 text-sm text-gray-muted-200 dark:text-paper/60">{t("admin.authorizedOnly")}</p>
        </Screen>
    );
}

export function AccessDenied({ email, onSignOut }: { email: string; onSignOut?: () => void }) {
    const { t } = useTranslation();
    return (
        <Screen>
            <h1 className="mt-5 text-2xl font-bold text-brand-800 dark:text-paper">{t("admin.accessDenied")}</h1>
            <p className="mt-2 text-gray-muted-200 dark:text-paper/70">
                <span className="font-medium text-gray-muted dark:text-paper">{email}</span> {t("admin.noModerationPermission")}
            </p>
            <Button
                variant="outline"
                size="lg"
                className="mt-6 w-full dark:border-brand-500/50 dark:text-paper dark:hover:bg-brand-700"
                onClick={onSignOut}
            >
                {t("admin.signOut")}
            </Button>
        </Screen>
    );
}

export function AuthLoading() {
    const { t } = useTranslation();
    return (
        <main className="grid min-h-svh place-items-center bg-paper dark:bg-brand-900">
            <LuLoader
                className="size-8 animate-spin text-primary dark:text-wood motion-reduce:animate-none"
                role="status"
                aria-label={t("admin.loading")}
            />
        </main>
    );
}
