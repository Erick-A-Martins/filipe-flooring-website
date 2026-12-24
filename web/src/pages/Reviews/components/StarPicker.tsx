import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

type StarPickerProps = {
    value: number;
    onChange: (n: number) => void;
    labelledBy: string;
};

export function StarPicker({ value, onChange, labelledBy }: StarPickerProps) {
    const { i18n } = useTranslation();
    const [hover, setHover] = useState(0);

    return (
        <div
            role="radiogroup"
            aria-labelledby={labelledBy}
            onMouseLeave={() => setHover(0)}
        >
            {[1, 2, 3, 4, 5].map((n) => (
                <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={value === n}
                    aria-label={new Intl.NumberFormat(i18n.resolvedLanguage).format(n)}
                    onClick={() => onChange(n)}
                    onMouseEnter={() => setHover(n)}
                    className="cursor-pointer rounded p-0.5 outline-none focus-visible:ring-2 focus-visible:ring-[#128030] focus-visible:ring-offset-2 dark:focus-visible:ring-wood dark:focus-visible:ring-offset-brand-800"
                >
                    <FaStar
                        className={cn(
                            "size-8 transition-colors",
                            n <= (hover || value)
                                ? "fill-amber-400 text-amber-400"
                                : "fill-slate-200 text-slate-200 dark:fill-brand-700 dark:text-brand-700",
                        )}
                    />
                </button>
            ))}
        </div>
    );
}
