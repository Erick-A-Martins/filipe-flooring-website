import { SectionHeader } from "@/components";
import { LvpCta } from "@/pages/Materials/components/LvpCta.tsx";
import { LuDroplets, LuLeaf, LuPawPrint } from "react-icons/lu";
import { RiDiamondLine } from "react-icons/ri";
import { TbHomeCheck } from "react-icons/tb";
import { BenefitItem } from "@/pages/Materials/components/BenefitItem.tsx";

const lvpBenefits = [
    {
        id: 1,
        icon: <RiDiamondLine />,
        title: "Modern Look",
        description: "Beautiful, natural wood appearance.",
    },
    {
        id: 2,
        icon: <LuDroplets />,
        title: "Moisture Resistant",
        description: "Ideal for high-traffic and everyday areas.",
    },
    {
        id: 3,
        icon: <LuPawPrint />,
        title: "Pet Friendly",
        description: "Scratch-resistant and easy to maintain.",
    },
    {
        id: 4,
        icon: <LuLeaf />,
        title: "Low Maintenance",
        description: "No waxing or special treatments needed.",
    },
    {
        id: 5,
        icon: <TbHomeCheck />,
        title: "Great for Any Space",
        description: "Perfect for living rooms, bedrooms, hallways, and more.",
    },
];

export function WhyChooseLvp() {
    return (
        <section className="bg-white py-12 lg:py-20">
            <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
                <SectionHeader title="Why Choose Our LVP?" className="flex flex-col gap-1 text-center" />

                <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-6 xl:mt-10 xl:grid-cols-5 xl:gap-0
                    xl:divide-x xl:divide-border"
                >
                    {lvpBenefits.map(({ id, ...benefit}, index) => (
                        <BenefitItem
                            key={id}
                            {...benefit}
                            className={index < 3 ? "sm:col-span-2" : "sm:col-span-3"}
                        />
                    ))}
                </ul>

                <LvpCta />
            </div>
        </section>
    );
}
