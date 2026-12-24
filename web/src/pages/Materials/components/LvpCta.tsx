import { Button } from "@/components/ui/button";
import { LuArrowRight, LuCalendarCheck } from "react-icons/lu";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export function LvpCta() {
    const { t } = useTranslation();
    return (
        <div className="relative mt-12 flex flex-col items-start gap-6
            overflow-hidden rounded-3xl bg-brand-700 px-6 py-8 shadow-xl dark:bg-brand-700 dark:shadow-brand-900/50
            sm:px-10 lg:mt-16 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
        >
            <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-full border border-wood/80 text-wood
                    lg:size-16 [&>svg]:size-7"
                >
                    <LuCalendarCheck aria-hidden="true" />
                </span>

                <div>
                <h3 className="text-2xl font-bold text-white lg:text-3xl">{t("materials.ctaTitle")}</h3>
                <p className="mt-1 text-white/80 lg:text-lg">{t("materials.ctaDescription")}</p>
                </div>
            </div>

            <Button
                size="lg"
                className="relative w-full dark:bg-wood dark:text-brand-900 dark:hover:bg-wood/90 sm:w-auto"
                render={<Link to="/contact" />}
                nativeButton={false}
            >
                <LuCalendarCheck /> {t("materials.ctaButton")} <LuArrowRight />
            </Button>
        </div>
    );
}
