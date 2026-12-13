import { LvpColors, WhyChooseLvp } from "@/pages/Materials/components";
import { FeaturesCard } from "@/components";
import { MdOutlineWaterDrop } from "react-icons/md";
import { AiOutlineSafety } from "react-icons/ai";
import { LuSparkles, LuWrench } from "react-icons/lu";

const features = [
    {
        title: "Waterproof",
        description: "Won't swell, warp, or get damaged by spills.",
        icon: <MdOutlineWaterDrop className="size-5 text-brand-800" />,
    },
    {
        title: "Long Lasting",
        description: "Built for everyday life with excellent durability.",
        icon: <AiOutlineSafety className="size-5 text-brand-800" />,
    },
    {
        title: "Easy to Clean",
        description: "Low maintenance - just sweep and mop.",
        icon: <LuSparkles className="size-5 text-brand-800" />,
    },
    {
        title: "Professional Installation",
        description: "Installed by experienced flooring specialists.",
        icon: <LuWrench className="size-5 text-brand-800" />,
    },
];

export default function Materials() {
    return (
        <main className="bg-paper">
            <FeaturesCard
                className="mx-auto w-full max-w-[1400px] px-5 pt-12 md:px-10"
                features={features}
            />
            <LvpColors />
            <WhyChooseLvp />
        </main>
    );
}
