import { Button } from "@/components/ui/button.tsx";
import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router";

import { lvp_01_01, lvp_02, lvp_03, lvp_04_01, lvp_05 } from "@/assets/images";

const data = [
    {
        // key: 1,
        // alt: "alt imagem",
        image: lvp_01_01
    },
    {image: lvp_02},
    {image: lvp_03},
    {image: lvp_04_01},
    {image: lvp_05},
];

export function Projects() {
    return (
        <section className="flex flex-col p-12 gap-12">
            <div className="flex flex-col items-center md:flex-row gap-8 justify-between">
                <div className="flex flex-col items-center md:items-start gap-3">
                    <h2 className="text-2xl md:text-4xl font-semibold">Recent Projects</h2>
                    <p className="text-[#717171]">Take a look at some of our latest flooring installations.</p>
                    <div className="flex items-center justify-center gap-2">
                        <span className="flex bg-brand-500 w-[30px] h-[3px] rounded-full"></span>
                        <span className="flex bg-wood w-[15px] h-[3px] rounded-full"></span>
                    </div>
                </div>

                <div className="flex items-end">
                    <NavLink to="/gallery">
                        <Button variant="outline" className="bg-white cursor-pointer border-brand-700" size="lg">
                            View More Projects
                            <FaLongArrowAltRight />
                        </Button>
                    </NavLink>
                </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
                {data.map(({ image }) => (
                    <div
                        key={image}
                        className="flex-1 basis-56 max-w-[300px] overflow-hidden rounded-xl shadow-md group"
                    >
                        <NavLink to="/gallery">
                            <img
                                src={image}
                                alt="Flooring project"
                                className="
                                    h-full w-full
                                    object-cover
                                    transition-transform duration-400 ease-out
                                    group-hover:scale-107 motion-reduce:transition-none
                                    "
                            />
                        </NavLink>
                    </div>
                ))}
            </div>
        </section>
    );
}
