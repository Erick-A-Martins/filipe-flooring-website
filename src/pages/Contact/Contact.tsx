import { ContactCards, ContactForm, Features } from "@/pages/Contact/components";
import { Hero } from "@/components";

export default function Contact() {
    return (
        <main className="bg-paper pb-12">
            <Hero
                label="Contact Us"
                description="Have a project in mind? We're here to help! Contact us for a free estimate, ask questions,
                        or schedule an in-person visit."
                showExtraContent={false}
            >
                <span className="block font-bold">Get in Touch</span>
                <span className="block font-bold">with <span className="text-wood">FILIPE Flooring</span> </span>
            </Hero>

            <section className="
                relative z-10
                mx-auto -mt-18
                flex flex-col
                items-center lg:items-start
                w-full max-w-[1200px]
                gap-5 px-5
                sm:px-8
                md:-mt-24
                lg:-mt-26 lg:flex-row lg:gap-8 lg:px-10"
            >
                <ContactCards />

                <div className="order-first min-w-0 lg:order-none lg:flex-1">
                    <ContactForm />
                </div>

            </section>

            <Features />
        </main>
    );
}
