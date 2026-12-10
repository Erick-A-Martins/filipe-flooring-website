import heroImage from "@/assets/images/hero.webp";
import { FaLongArrowAltRight, FaRegCheckCircle } from "react-icons/fa";
import { Button } from "@/components/ui/button.tsx";
import { GrGallery } from "react-icons/gr";

const features = [
    { label: "Reliable" },
    { label: "Experienced" },
    { label: "Affordable" },
    { label: "Local" },
];

export function Hero() {
    return (
        <section
            className="flex items-center px-6 lg:px-12 relative min-h-[650px] bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-800 via-brand-800/80 to-transparent"></div>

            <div className="flex flex-col gap-8 max-w-[600px] relative z-10">

                <div className="flex gap-4 items-center">
                    <span className="flex bg-wood w-[25px] md:w-[50px] h-[3px] rounded-full"></span>
                    <span className="text-sm md:text-lg text-wood">Quality Flooring Solutions</span>
                </div>

                <div className="flex flex-col gap-6">
                    <h1 className="text-4xl md:text-5xl lg:text-7xl text-paper">
                        <span className="block font-bold">Beautiful Floors.</span>
                        <span className="block text-wood font-bold">Built to Last.</span>
                    </h1>
                    <p className="text-base md:text-xl lg:text-2xl font-light text-paper">Professional flooring installation for your home or business in the Atlanta, GA area.</p>
                </div>

                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    {features.map(({label}) => (
                        <div className="flex w-fit py-2 px-4 gap-2 border border-gray-muted rounded-full items-center text-paper bg-gray-translucent">
                            <FaRegCheckCircle className="text-brand-400" />
                            {label}
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
                    <Button className="cursor-pointer shadow-md shadow-brand-700" size="lg">
                        Get a Free Estimate
                        <FaLongArrowAltRight />
                    </Button>

                    <Button className="cursor-pointer shadow-md shadow-brand-700 bg-gray-translucent border border-gray-muted hover:bg-transparent" size="lg">
                        <GrGallery />
                        View Our Work
                    </Button>
                </div>

            </div>
        </section>
    );
}
