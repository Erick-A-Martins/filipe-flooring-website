import type { ReactNode } from "react";
import { LuMail } from "react-icons/lu";
import { FaInstagram, FaLocationArrow, FaRegClock } from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";

type ContactItem = {
    id: number,
    title: string,
    contact: string,
    icon: ReactNode,
    link?: string,
}

const contacts: ContactItem[] = [
    {
        id: 1,
        title: "Email",
        contact: "filipeflooring@gmail.com",
        icon: <LuMail className="size-5 text-brand-800" />,
        link: "mailto:filipeflooring@gmail.com"
    },
    {
        id: 2,
        title: "Instagram",
        contact: "@filipeflooring",
        icon: <FaInstagram className="size-5 text-brand-800" />,
        link: "https://www.instagram.com/filipeflooring"
    },
    {
        id: 3,
        title: "Service Area",
        contact: "Atlanta, GA and Surrounding Areas",
        icon: <HiOutlineLocationMarker className="size-5 text-brand-800" />
    },
    {
        id: 4,
        title: "Business Hours",
        contact: "Monday - Saturday 7:00 AM - 6:00 PM Sunday By Appointment",
        icon: <FaRegClock className="size-5 text-brand-800" />
    },
];

export function ContactCards() {
    return (
        <div className="flex flex-col items-center w-full sm:w-[540px] lg:w-[430px] gap-4 lg:shrink-0">
            {contacts.map(({id, title, contact, icon, link}) => (
                <div
                    key={id}
                    className="flex gap-4
                        items-center justify-between
                        p-6 py-8 md:py-12
                        bg-white rounded-xl shadow-lg w-full"
                >
                    <div className="flex gap-4 items-center">
                        <div className="w-fit h-fit rounded-lg p-3 bg-green-translucent">
                            {icon}
                        </div>

                        <div className="flex flex-col">
                            <span className="text-sm text-[#717171]">{title}</span>
                            <span className="text-sm md:text-base font-semibold">{contact}</span>
                        </div>
                    </div>

                    {link ?
                        <div className="cursor-pointer p-4 rounded-full mb-auto hover:bg-green-translucent transition-colors duration-400">
                            <a href="">
                                <FaLocationArrow className="size-3 text-brand-500" />
                            </a>
                        </div>
                        : <></>}
                </div>
            ))}
        </div>
    );
}
