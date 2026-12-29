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
        <header className="bg-brand-800 text-white dark:bg-brand-900 dark:border-b dark:border-brand-700">
            <div className="mx-auto flex h-20 w-full max-w-[1200px] items-center gap-3 px-4 sm:px-8 xl:px-10">
                <img src={logo} alt="" className="size-12 shrink-0 rounded-full xl:size-14" />

                <div className="min-w-0 flex-1">
                    <h1 className="truncate text-lg font-bold xl:text-2xl">
                        { activeSection === "reviews"
                            ? t("admin.reviewsTitle")
                            : t("admin.projectsTitle")
                        }
                    </h1>
                    <p className="text-sm text-white/70">
                        <span className="hidden sm:inline">FILIPE Flooring · </span>{t("admin.admin")}
                    </p>
                </div>

                <nav aria-label={t("admin.sections")}>
                    <div className="mx-auto flex max-w-[1200px] gap-2 px-4 py-2 sm:px-8 xl:px-10">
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
                <span className="hidden text-sm lg:block">{email}</span>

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
        </header>
    );
}
