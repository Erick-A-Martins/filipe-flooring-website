import { heroImage } from "@/assets/images";
import { FaRegCheckCircle } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { GrGallery } from "react-icons/gr";
import { ContactButton } from "@/components";
import type { ReactNode } from "react";
import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";

const features = [
    { key: 1, labelKey: "home.featureReliable" },
    { key: 2, labelKey: "home.featureExperienced" },
    { key: 3, labelKey: "home.featureAffordable" },
    { key: 4, labelKey: "home.featureLocal" },
] as const;

type HeroProps = {
    label: string,
    children: ReactNode,
    description: string,
}

export function Hero({ label, children, description }: HeroProps) {
    const { t } = useTranslation();
    return (
        <section
            className="flex items-center px-6 lg:px-12 relative min-h-[650px] bg-cover bg-center"
            style={{backgroundImage: `url(${heroImage})`}}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-800 dark:from-black via-brand-800/85 dark:via-black/85 to-transparent"></div>

            <div className="flex flex-col gap-8 max-w-[700px] relative z-10">

                <div className="flex gap-4 items-center">
                    <span className="flex bg-wood w-[25px] md:w-[50px] h-[3px] rounded-full"></span>
                    <span className="text-sm md:text-lg text-wood">{label}</span>
                </div>

                <div className="flex flex-col gap-6">
                    <h1 className="text-4xl md:text-5xl lg:text-7xl text-paper">
                        {children}
                    </h1>
                    <p className="text-base md:text-xl lg:text-2xl font-light text-paper">{description}</p>
                </div>

                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    {features.map(({key, labelKey}) => (
                        <div
                            key={key}
                            className="flex w-fit py-2 px-4 gap-2 border border-gray-muted rounded-full items-center text-paper bg-gray-translucent"
                        >
                            <FaRegCheckCircle className="text-brand-400"/>
                            {t(labelKey)}
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
                    <ContactButton/>

                    <Button
                        className="cursor-pointer shadow-md shadow-brand-700 bg-gray-translucent border border-gray-muted hover:bg-transparent dark:text-primary"
                        size="lg"
                        render={<NavLink to="/our-work"/>}
                    >
                        <GrGallery/>
                        {t("home.viewOurWork")}
                    </Button>
                </div>

            </div>
        </section>
    );
}
