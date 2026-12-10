import { FiLayers } from "react-icons/fi";
import { ServiceCard } from "@/pages/Home/components/ServiceCard.tsx";
import { Gi3dStairs, GiWoodBeam } from "react-icons/gi";
import { RxRulerSquare } from "react-icons/rx";

const services = [
    {
        icon: <RxRulerSquare className="size-8 text-brand-800" />,
        title: "LVP Installation",
        description: "Durable. Waterproof. Beautiful."
    },
    {
        icon: <GiWoodBeam className="size-8 text-brand-800" />,
        title: "Hardwood Flooring",
        description: "Timeless. Classic. Elegant"
    },
    {
        icon: <FiLayers className="size-8 text-brand-800" />,
        title: "Laminate Flooring",
        description: "Affordable. Stylish. Versatle."
    },
    {
        icon: <Gi3dStairs className="size-8 text-brand-800" />,
        title: "Stair Installation",
        description: "Safe. Solid. Professionally Finished."
    },
];

export function Services() {
    return(
        <section className="
            flex flex-col
            justify-center items-center
            gap-10
            relative z-10
            -mt-10
            bg-paper
            pt-20 pb-20 px-6 md:px-12
            [clip-path:polygon(0_40px,100%_0,100%_100%,0_100%)]"
        >
            <div className="flex flex-col gap-3 text-center">
                <h2 className="text-2xl md:text-4xl font-semibold">Our Services</h2>
                <p className="text-[#717171]">High-quality flooring installation and finishing.</p>

                <div className="flex items-center justify-center gap-2">
                    <span className="flex bg-brand-500 w-[30px] h-[3px] rounded-full"></span>
                    <span className="flex bg-wood w-[15px] h-[3px] rounded-full"></span>
                </div>
            </div>

            <div className="flex flex-wrap h-full justify-center gap-6">
                {services.map((s) => (
                    <div key={s.title} className="flex-1 basis-56 max-w-[270px]">
                        <ServiceCard {...s} />
                    </div>
                ))}
            </div>
        </section>
    );
}
