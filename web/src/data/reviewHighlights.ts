import type { IconType } from "react-icons";
import { LuAward, LuClock, LuShieldCheck } from "react-icons/lu";

export const reviewHighlights: { label: string; short: string; icon: IconType }[] = [
    { label: "Quality Workmanship", short: "Quality", icon: LuAward },
    { label: "On Time & Reliable", short: "On time", icon: LuClock  },
    { label: "Professional & Trustworthy", short: "Trusted", icon: LuShieldCheck },
];