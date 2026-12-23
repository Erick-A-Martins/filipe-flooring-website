import type { IconType } from "react-icons";

type ServiceCardProps = {
    icon: IconType,
    title: string,
    description: string,
}

export function ServiceCard({ icon, title, description }: ServiceCardProps) {
    const Icon = icon;

    return (
        <div className="
            flex flex-col
            items-center justify-start text-center
            h-full w-full
            gap-4 px-6 py-8
            bg-card rounded-xl
            border border-b-4 border-border border-b-primary
            shadow-md
            "
        >
            <div className="w-fit rounded-full p-6 bg-green-translucent">
                <Icon className="size-8 text-brand-800 dark:text-primary" />
            </div>
            <div className="flex flex-col gap-1">
                <span className="text-xl md:text-2xl font-semibold">{title}</span>
                <span className="text-gray-muted-200 dark:text-primary">{description}</span>
            </div>
        </div>
    );
}
