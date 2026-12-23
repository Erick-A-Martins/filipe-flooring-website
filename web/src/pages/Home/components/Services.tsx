import { ServiceCard } from "@/pages/Home/components/ServiceCard";
import { SectionHeader } from "@/components";
import { services } from "@/pages/Home/data";

export function Services() {
    return(
        <section className="
            flex flex-col
            justify-center items-center
            gap-10
            relative z-10
            -mt-10
            bg-paper dark:bg-brand-800
            pt-20 pb-20 px-6 md:px-12
            [clip-path:polygon(0_40px,100%_0,100%_100%,0_100%)]"
        >
            <SectionHeader
                title="Our Services"
                description="High-quality flooring installation and finishing."
                className="flex flex-col gap-3 text-center"
            />

            <div className="flex flex-wrap h-full justify-center gap-6">
                {services.map(({ id, ...service}) => (
                    <div key={id} className="flex-1 basis-56 max-w-[270px]">
                        <ServiceCard {...service} />
                    </div>
                ))}
            </div>
        </section>
    );
}
