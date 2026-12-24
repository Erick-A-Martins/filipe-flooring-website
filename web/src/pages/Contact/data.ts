import { LuClipboardCheck, LuHandshake, LuMail } from "react-icons/lu";
import { TbCalendarClock } from "react-icons/tb";
import { AiOutlineSafety } from "react-icons/ai";
import { FaInstagram, FaRegClock } from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";

export const features = [
    {
        id: 1,
        titleKey: "contact.freeEstimates",
        descriptionKey: "contact.noObligation",
        icon: LuClipboardCheck,
    },
    {
        id: 2,
        titleKey: "contact.flexibleScheduling",
        descriptionKey: "contact.workAroundNeeds",
        icon: TbCalendarClock,
    },
    {
        id: 3,
        titleKey: "contact.reliableProfessional",
        descriptionKey: "contact.qualityTrust",
        icon: AiOutlineSafety,
    },
    {
        id: 4,
        titleKey: "contact.localTrusted",
        descriptionKey: "contact.servingAtlanta",
        icon: LuHandshake,
    },
];

export const contacts = [
    {
        id: 1,
        titleKey: "contact.email",
        contact: "filipeflooring@gmail.com",
        contactKey: undefined,
        icon: LuMail,
        link: "mailto:filipeflooring@gmail.com",
    },
    {
        id: 2,
        titleKey: "contact.instagram",
        contact: "@filipeflooring",
        contactKey: undefined,
        icon: FaInstagram,
        link: "https://www.instagram.com/filipeflooring",
    },
    {
        id: 3,
        titleKey: "contact.serviceArea",
        contactKey: "contact.location",
        icon: HiOutlineLocationMarker,
    },
    {
        id: 4,
        titleKey: "contact.businessHours",
        contactKey: "contact.hours",
        icon: FaRegClock,
    },
];
