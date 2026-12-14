import { cn } from "@/lib/utils.ts";
import type { IconType } from "react-icons";

type BenefitItemProps = {
    icon: IconType,
    title: string,
    description: string,
    className?: string,
};

export function BenefitItem({ icon, title, description, className }: BenefitItemProps) {
    const Icon = icon;

    return (
        <li
            className={cn(
                "flex items-start gap-3.5 rounded-2xl bg-paper p-5",
                "xl:col-span-1 xl:rounded-none xl:bg-transparent xl:px-5 xl:py-1.5",
                "xl:first:pl-0 xl:last:pr-0",
                className,
            )}
        >
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-500/10 text-brand-700 [&>svg]:size-6">
                <Icon />
            </span>

            <div>
                <h3 className="font-semibold text-brand-800">{title}</h3>
                <p className="mt-0.5 text-sm text-gray-muted-200">{description}</p>
            </div>
        </li>
    );
}
