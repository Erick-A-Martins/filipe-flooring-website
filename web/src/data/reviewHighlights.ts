import type { IconType } from "react-icons";
import { LuAward, LuClock, LuShieldCheck } from "react-icons/lu";

export const reviewHighlights: { labelKey: string; shortKey: string; icon: IconType }[] = [
    { labelKey: "reviews.highlightQuality", shortKey: "reviews.highlightQualityShort", icon: LuAward },
    { labelKey: "reviews.highlightOnTime", shortKey: "reviews.highlightOnTimeShort", icon: LuClock  },
    { labelKey: "reviews.highlightTrusted", shortKey: "reviews.highlightTrustedShort", icon: LuShieldCheck },
];
