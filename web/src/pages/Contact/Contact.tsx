import { ContactMethods, ContactForm } from "@/pages/Contact/components";
import { FeaturesCard } from "@/components";
import { features } from "@/pages/Contact/data";
import { useTranslation } from "react-i18next";

export default function Contact() {
    const { t } = useTranslation();
    return (
        <main className="bg-paper dark:bg-brand-900 pb-12">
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
                <ContactMethods />

                <div className="order-first w-full min-w-0 lg:order-none lg:flex-1">
                    <ContactForm />
                </div>

            </section>

            <FeaturesCard
                features={features.map(({ id, icon, titleKey, descriptionKey }) => ({
                    id,
                    icon,
                    title: t(titleKey),
                    description: t(descriptionKey),
                }))}
                className="mx-auto w-full max-w-[1200px] px-5 md:px-10"
            />
        </main>
    );
}
