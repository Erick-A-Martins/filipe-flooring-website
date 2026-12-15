import { LuClipboardCheck, LuHandshake, LuMail } from "react-icons/lu";
import { TbCalendarClock } from "react-icons/tb";
import { AiOutlineSafety } from "react-icons/ai";
import { FaInstagram, FaRegClock } from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";

export const features = [
    {
        id: 1,
        title: "Free Estimates",
        description: "No obligation.",
        icon: LuClipboardCheck,
    },
    {
        id: 2,
        title: "Flexible Scheduling",
        description: "We work around your needs.",
        icon: TbCalendarClock,
    },
    {
        id: 3,
        title: "Reliable & Professional",
        description: "Quality work you can trust.",
        icon: AiOutlineSafety,
    },
    {
        id: 4,
        title: "Local & Trusted",
        description: "Serving Metro Atlanta, GA.",
        icon: LuHandshake,
    },
];

export const contacts = [
    {
        id: 1,
        title: "Email",
        contact: "filipeflooring@gmail.com",
        icon: LuMail,
        link: "mailto:filipeflooring@gmail.com",
    },
    {
        id: 2,
        title: "Instagram",
        contact: "@filipeflooring",
        icon: FaInstagram,
        link: "https://www.instagram.com/filipeflooring",
    },
    {
        id: 3,
        title: "Service Area",
        contact: "Atlanta, GA and Surrounding Areas",
        icon: HiOutlineLocationMarker,
    },
    {
        id: 4,
        title: "Business Hours",
        contact: "Monday - Saturday 7:00 AM - 6:00 PM Sunday By Appointment",
        icon: FaRegClock,
    },
];
