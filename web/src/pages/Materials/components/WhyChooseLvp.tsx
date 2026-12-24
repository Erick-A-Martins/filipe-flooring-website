import { SectionHeader } from "@/components";
import { LvpCta } from "@/pages/Materials/components/LvpCta";
import { BenefitItem } from "@/pages/Materials/components/BenefitItem";
import { lvpBenefits } from "@/pages/Materials/data";
import { useTranslation } from "react-i18next";

export function WhyChooseLvp() {
    const { t } = useTranslation();
    return (
        <section className="bg-white py-12 shadow-sm dark:bg-brand-900 dark:shadow-lg dark:shadow-brand-900/40 lg:py-20">
            <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
                <SectionHeader title={t("materials.whyTitle")} className="flex flex-col gap-1 text-center" />

                <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-6 xl:mt-10 xl:grid-cols-5 xl:gap-0
                    xl:divide-x xl:divide-border"
                >
                    {lvpBenefits.map(({ id, icon, titleKey, descriptionKey }, index) => (
                        <BenefitItem
                            key={id}
                            icon={icon}
                            title={t(titleKey)}
                            description={t(descriptionKey)}
                            className={index < 3 ? "sm:col-span-2" : "sm:col-span-3"}
                        />
                    ))}
                </ul>

                <LvpCta />
            </div>
        </section>
    );
}
