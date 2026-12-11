import { LuClipboardCheck, LuHandshake } from "react-icons/lu";
import { TbCalendarClock } from "react-icons/tb";
import { AiOutlineSafety } from "react-icons/ai";

const features = [
    {
        title: "Free Estimates",
        description: "No obligation.",
        icon: <LuClipboardCheck className="size-5 text-brand-800" />,
    },
    {
        title: "Flexible Scheduling",
        description: "We work around your needs.",
        icon: <TbCalendarClock className="size-5 text-brand-800" />,
    },
    {
        title: "Reliable & Professional",
        description: "Quality work you can trust.",
        icon: <AiOutlineSafety className="size-5 text-brand-800" />,
    },
    {
        title: "Local & Trusted",
        description: "Serving Metro Atlanta, GA.",
        icon: <LuHandshake className="size-5 text-brand-800" />,
    },
];

export function Features() {
    return (
        <section className="mt-12 mx-auto w-full max-w-[1200px] px-5 md:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 items-center bg-white rounded-xl shadow-md">
                {features.map(({ title, description, icon }) => (
                    <div
                        key={title}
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
                        <div className="w-fit h-fit rounded-full p-3 bg-green-translucent">{icon}</div>
                        <div className="flex flex-col">
                            <span className="text-sm md:text-base font-semibold">{title}</span>
                            <span className="text-xs md:text-sm text-[#717171]">{description}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
