import { MdOutlineWaterDrop } from "react-icons/md";
import { AiOutlineSafety } from "react-icons/ai";
import { LuDroplets, LuLeaf, LuPawPrint, LuSparkles, LuWrench } from "react-icons/lu";
import { RiDiamondLine } from "react-icons/ri";
import { TbHomeCheck } from "react-icons/tb";

export const features = [
    {
        id: 1,
        title: "Waterproof",
        description: "Won't swell, warp, or get damaged by spills.",
        icon: MdOutlineWaterDrop,
    },
    {
        id: 2,
        title: "Long Lasting",
        description: "Built for everyday life with excellent durability.",
        icon: AiOutlineSafety,
    },
    {
        id: 3,
        title: "Easy to Clean",
        description: "Low maintenance - just sweep and mop.",
        icon: LuSparkles,
    },
    {
        id: 4,
        title: "Professional Installation",
        description: "Installed by experienced flooring specialists.",
        icon: LuWrench,
    },
];

export const lvpBenefits = [
    {
        id: 1,
        icon: RiDiamondLine,
        title: "Modern Look",
        description: "Beautiful, natural wood appearance.",
    },
    {
        id: 2,
        icon: LuDroplets,
        title: "Moisture Resistant",
        description: "Ideal for high-traffic and everyday areas.",
    },
    {
        id: 3,
        icon: LuPawPrint,
        title: "Pet Friendly",
        description: "Scratch-resistant and easy to maintain.",
    },
    {
        id: 4,
        icon: LuLeaf,
        title: "Low Maintenance",
        description: "No waxing or special treatments needed.",
    },
    {
        id: 5,
        icon: TbHomeCheck,
        title: "Great for Any Space",
        description: "Perfect for living rooms, bedrooms, hallways, and more.",
    },
];
