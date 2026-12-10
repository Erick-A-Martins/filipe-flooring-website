import logo from "../assets/images/logo.webp";
import { NavLink } from "react-router";
import { VscLocation } from "react-icons/vsc";
import { FaInstagram, FaLongArrowAltRight } from "react-icons/fa";
import { LuMail } from "react-icons/lu";
import { IconButton } from "./IconButton.tsx";
import { Button } from "@/components/ui/button.tsx";

export function Footer() {
    return (
        <footer className="flex flex-col items-center justify-between gap-[3rem] bg-brand-800 px-8 py-16 text-paper">

            <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
                <div className="flex flex-col gap-6">
                    <div className="flex justify-center items-center gap-4">
                        <img src={logo} alt="Logo image" width={100} height={100}/>
                        <div>
                            <span className="block text-3xl lg:text-4xl font-semibold">
                                FILIPE
                            </span>
                                <span className="block text-sm font-medium tracking-[0.5rem] text-wood">
                                FLOORING
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-center items-center gap-2">
                        <VscLocation className="size-5 text-wood" aria-hidden="true" />
                        <span className="text-xs md:text-base font-light">Atlanta, GA & Surrounding Areas</span>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-16 lg:gap-32">
                    <div className="flex flex-col items-center lg:items-start gap-4">
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-semibold">Navigate</span>
                            <span className="flex bg-wood w-[20px] h-[3px] rounded-full"></span>
                        </div>
                        <nav className="flex flex-col gap-3" aria-label="Main navigation">
                            <NavLink className="font-light hover:text-wood transition-colors duration-300" to="/services">Services</NavLink>
                            <NavLink className="font-light hover:text-wood transition-colors duration-300" to="/gallery">Gallery</NavLink>
                            <NavLink className="font-light hover:text-wood transition-colors duration-300" to="/our-materials">Our Materials</NavLink>
                            <NavLink className="font-light hover:text-wood transition-colors duration-300" to="/reviews">Reviews</NavLink>
                            <NavLink className="font-light hover:text-wood transition-colors duration-300" to="/contact">Contact</NavLink>
                        </nav>
                    </div>

                    <div className="flex flex-col items-center lg:items-start gap-4">
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-semibold">Services</span>
                            <span className="flex bg-wood w-[20px] h-[3px] rounded-full"></span>
                        </div>

                        <div className="flex flex-col gap-3">
                            <span className="font-light">LVP Installation</span>
                            <span className="font-light">Hardwood Flooring</span>
                            <span className="font-light">Laminate Flooring</span>
                            <span className="font-light">Stair Installation</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center lg:items-start gap-4">
                    <div className="flex items-center gap-3">
                        <span className="text-lg font-semibold">Follow us</span>
                        <span className="flex bg-wood w-[20px] h-[3px] rounded-full"></span>
                    </div>

                    <div className="flex gap-3">
                        <IconButton
                            href="https://www.instagram.com/filipeflooring"
                            label="Intagram"
                        >
                            <FaInstagram className="block size-5 transition-colors duration-300 group-hover:text-wood" aria-hidden="true" />
                        </IconButton>

                        <IconButton
                            href="mailto:filipeflooring@gmail.com"
                            label="Mail"
                        >
                            <LuMail className="block size-5 transition-colors duration-300 group-hover:text-wood" aria-hidden="true" />
                        </IconButton>
                    </div>

                    <Button className="cursor-pointer shadow-md shadow-brand-700" size="lg">
                        Get a Free Estimate
                        <FaLongArrowAltRight />
                    </Button>
                </div>
            </div>

            <hr className="w-full h-[1px] border-none bg-[#6b6b6b]" />

            <div className="text-xs md:text-base mr-auto text-[#b7b7b7]">
                &copy; 2026 Filipe Flooring. All rights reserved.
            </div>

        </footer>
    );
}
