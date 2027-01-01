import { LuLogOut } from "react-icons/lu";
import { Button } from "@/components/ui/button.tsx";
import { logo } from "@/assets/images";
import { ConfigurationButton } from "@/components";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

type AdminSection = "reviews" | "projects";

type AdminHeaderProps = {
    email: string;
    activeSection: AdminSection;
    onSignOut?: () => void;
};

export function AdminHeader({ email, activeSection, onSignOut }: AdminHeaderProps) {
    const { t } = useTranslation();
    return (
        <header className="bg-brand-800 text-white dark:border-b dark:border-brand-700 dark:bg-brand-900">
            <div className="mx-auto flex min-h-16 w-full max-w-[1200px] items-center gap-2 px-3 sm:min-h-20 sm:gap-3 sm:px-8 xl:px-10">
                <img src={logo} alt="" className="size-12 shrink-0 rounded-full xl:size-14" />

                <div className="min-w-0 flex-1 sm:flex-none">
                    <h1 className="truncate text-base font-bold sm:text-lg xl:text-2xl">
                        { activeSection === "reviews"
                            ? t("admin.reviewsTitle")
                            : t("admin.projectsTitle")
                        }
                    </h1>
                    <p className="text-xs text-white/70 sm:text-sm">
                        <span className="hidden sm:inline">FILIPE Flooring · </span>{t("admin.admin")}
                    </p>
                </div>

                <nav aria-label={t("admin.sections")} className="hidden sm:block sm:flex-1">
                    <div className="flex justify-center gap-2">
                        <Link
                            to="/admin/reviews"
                            aria-current={activeSection === "reviews" ? "page" : undefined}
                            className={
                                activeSection === "reviews"
                                    ? "rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-900"
                                    : "rounded-full px-5 py-2 text-sm text-white/80 hover:bg-white/10"
                            }
                        >
                            {t("admin.nav.reviews")}
                        </Link>

                        <Link
                            to="/admin/projects"
                            aria-current={activeSection === "projects" ? "page" : undefined}
                            className={
                                activeSection === "projects"
                                    ? "rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-900"
                                    : "rounded-full px-5 py-2 text-sm text-white/80 hover:bg-white/10"
                            }
                        >
                            {t("admin.nav.projects")}
                        </Link>
                    </div>
                </nav>

                <ConfigurationButton appearance="admin" />
                <span className="hidden text-sm xl:block">{email}</span>

                <Button
                    variant="outline"
                    className="hidden border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white sm:inline-flex"
                    onClick={onSignOut}
                >
                    <LuLogOut /> {t("admin.signOut")}
                </Button>

                <Button
                    variant="outline"
                    size="icon"
                    aria-label={t("admin.signOut")}
                    className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white sm:hidden"
                    onClick={onSignOut}
                >
                    <LuLogOut />
                </Button>
            </div>

            <nav aria-label={t("admin.sections")} className="border-t border-white/15 px-3 py-2 sm:hidden">
                <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-2">
                    <Link
                        to="/admin/reviews"
                        aria-current={activeSection === "reviews" ? "page" : undefined}
                        className={
                            activeSection === "reviews"
                                ? "rounded-xl bg-white px-3 py-2 text-center text-sm font-semibold text-brand-900"
                                : "rounded-xl px-3 py-2 text-center text-sm text-white/80 hover:bg-white/10"
                        }
                    >
                        {t("admin.nav.reviews")}
                    </Link>
                    <Link
                        to="/admin/projects"
                        aria-current={activeSection === "projects" ? "page" : undefined}
                        className={
                            activeSection === "projects"
                                ? "rounded-xl bg-white px-3 py-2 text-center text-sm font-semibold text-brand-900"
                                : "rounded-xl px-3 py-2 text-center text-sm text-white/80 hover:bg-white/10"
                        }
                    >
                        {t("admin.nav.projects")}
                    </Link>
                </div>
            </nav>
        </header>
    );
}
