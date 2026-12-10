import type { ReactNode } from "react";

type ServiceCardProps = {
    icon: ReactNode,
    title: string,
    description: string,
}

export function ServiceCard({ icon, title, description }: ServiceCardProps) {
    return (
        <div className="
            flex flex-col
            items-center justify-start text-center
            h-full w-full
            gap-4 px-6 py-8
            bg-white rounded-xl
            border border-b-4 border-border border-b-primary
            shadow-md
            "
        >
            <div className="w-fit rounded-full p-6 bg-green-translucent">
                {icon}
            </div>
            <div className="flex flex-col gap-1">
                <span className="text-xl md:text-2xl font-semibold">{title}</span>
                <span className="text-[#717171]">{description}</span>
            </div>
        </div>
    );
}
