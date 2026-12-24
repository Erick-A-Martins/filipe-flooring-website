import type { IconType } from "react-icons";

interface Feature {
    id: number;
    title: string;
    description: string;
    icon: IconType;
}

interface FeaturesCardProps {
    features: Feature[];
    className?: string;
}

export function FeaturesCard({ features, className = "" }: FeaturesCardProps) {
    return (
        <section className={className}>
            <div className="grid grid-cols-2 lg:grid-cols-4 items-center bg-card dark:bg-brand-800 rounded-xl shadow-md dark:shadow-brand-700">
                {features.map((feature) => {
                    const Icon = feature.icon;

                    return (
                        <div
                            key={feature.id}
                            className="flex flex-col md:flex-row gap-3 items-start justify-start
                                p-5 md:p-6
                                border-r border-b border-gray-200
                                [&:nth-child(2n)]:border-r-0
                                lg:[&:nth-child(2n)]:border-r
                                md:[&:nth-child(4n)]:border-r-0
                                md:border-b-0
                                divide-y-2 divide-primary
                                w-full h-full"
                        >
                            <div className="w-fit h-fit rounded-full p-3 bg-green-translucent">
                                <Icon className="size-5 text-brand-800 dark:text-primary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm md:text-base font-semibold">{feature.title}</span>
                                <span className="text-xs md:text-sm text-gray-muted-200 dark:text-primary">{feature.description}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
