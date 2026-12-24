import { type LvpColor, toneInfo } from "@/data/lvpColors";
import { useTranslation } from "react-i18next";

type ColorCardProps = {
    color: LvpColor,
};

export function ColorCard({ color }: ColorCardProps) {
    const { t } = useTranslation();
    return (
        <div
            className="group overflow-hidden rounded-2xl border bg-white text-left shadow-md transition duration-200
                hover:-translate-y-1 hover:border-primary hover:shadow-lg dark:border-brand-700 dark:bg-brand-800 dark:hover:border-wood dark:hover:shadow-brand-900/50
                motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={color.image}
                    alt=""
                    width={352}
                    height={372}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover
                        transition-transform duration-500
                        group-hover:scale-105 motion-reduce:transition-none"
                />
            </div>

            <div className="flex items-center justify-between px-3 py-2.5 sm:px-4 sm:py-3">
                <span className="font-semibold text-sm sm:text-base text-brand-800 dark:text-paper">
                    {color.name}
                    <span className="sr-only">, {t("materials.viewLarger")}</span>
                </span>

                <span
                    aria-hidden="true"
                    className="size-3.5 rounded-full border"
                    style={{ background: toneInfo[color.tone].dot }}
                />
            </div>
        </div>
    );
}
