import { ProjectGallery } from "@/pages/Gallery/components";
import { projects } from "@/data/projects";
import { SectionHeader } from "@/components";
import { useTranslation } from "react-i18next";

export default function Gallery() {
    const { t } = useTranslation();
    return (
        <main className="bg-paper dark:bg-brand-900">
            <section className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 xl:px-10 xl:py-14">
                <SectionHeader
                    title={t("gallery.title")}
                    description={t("gallery.description")}
                    className="flex flex-col items-center md:items-start gap-3 mb-12"
                />
                <ProjectGallery projects={projects} />
            </section>
        </main>
    );
}
