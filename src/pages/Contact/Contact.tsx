import { ContactCards, ContactForm } from "@/pages/Contact/components";
import { LuClipboardCheck, LuHandshake } from "react-icons/lu";
import { TbCalendarClock } from "react-icons/tb";
import { AiOutlineSafety } from "react-icons/ai";
import { FeaturesCard } from "@/components";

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

export default function Contact() {
    return (
        <main className="bg-paper pb-12">
            <section className="
                relative z-10
                mx-auto py-12
                flex flex-col
                items-center lg:items-start
                w-full max-w-[1200px]
                gap-5 px-5
                sm:px-8
                lg:flex-row lg:gap-8 lg:px-10"
            >
                <ContactCards />

                <div className="order-first min-w-0 lg:order-none lg:flex-1">
                    <ContactForm />
                </div>

            </section>

            <FeaturesCard
                className="mx-auto w-full max-w-[1200px] px-5 md:px-10"
                features={features}
            />
        </main>
    );
}
