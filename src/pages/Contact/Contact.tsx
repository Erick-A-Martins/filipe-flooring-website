import { ContactCards, ContactForm, ContactHero, Features } from "@/pages/Contact/components";

export function Contact() {
    return (
        <main className="bg-paper pb-12">
            <ContactHero />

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
                {/*<div className="w-full lg:w-[430px] lg:shrink-0">*/}
                    <ContactCards />
                {/*</div>*/}

                <div className="order-first min-w-0 lg:order-none lg:flex-1">
                    <ContactForm />
                </div>
            </section>

            {/*<section className="px-5">*/}
                <Features />
            {/*</section>*/}

        </main>
    );
}
