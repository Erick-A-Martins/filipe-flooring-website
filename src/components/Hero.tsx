import heroImage from "@/assets/images/hero.webp";
import { FaRegCheckCircle } from "react-icons/fa";
import { Button } from "@/components/ui/button.tsx";
import { GrGallery } from "react-icons/gr";
import { ContactButton } from "@/components/index.ts";
import type { ReactNode } from "react";

const features = [
    { key: 1, label: "Reliable" },
    { key: 2, label: "Experienced" },
    { key: 3, label: "Affordable" },
    { key: 4, label: "Local" },
]

type HeroProps = {
    label: string,
    children: ReactNode,
    description: string,
    showExtraContent: boolean,
}

export function Hero({ label, children, description, showExtraContent = false }: HeroProps) {
    return (
        <section
            className="flex items-center px-6 lg:px-12 relative min-h-[650px] bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-800 via-brand-800/80 to-transparent"></div>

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

                {showExtraContent && (
                    <>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                            {features.map(({key,label}) => (
                                <div
                                    key={key}
                                    className="flex w-fit py-2 px-4 gap-2 border border-gray-muted rounded-full items-center text-paper bg-gray-translucent"
                                >
                                    <FaRegCheckCircle className="text-brand-400" />
                                    {label}
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
                            <ContactButton />

                            <Button className="cursor-pointer shadow-md shadow-brand-700 bg-gray-translucent border border-gray-muted hover:bg-transparent" size="lg">
                                <GrGallery />
                                View Our Work
                            </Button>
                        </div>
                    </>
                )}

            </div>
        </section>
    );
}
