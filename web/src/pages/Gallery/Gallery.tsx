import { ProjectGallery } from "@/pages/Gallery/components";
import { SectionHeader } from "@/components";
import { useTranslation } from "react-i18next";
import { usePublicProjects } from "@/pages/Gallery/hooks/usePublicProjects.ts";

export default function Gallery() {
    const { t } = useTranslation();
    const { projects, status, retry } = usePublicProjects();

    return (
        <main className="bg-paper dark:bg-brand-900">
            <section className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 xl:px-10 xl:py-14">
                <SectionHeader
                    title={t("gallery.title")}
                    description={t("gallery.description")}
                    className="flex flex-col items-center md:items-start gap-3 mb-12"
                />
                {status === "loading" && (
                    <p role="status" className="py-16 text-center">
                        Loading projects...
                    </p>
                )}

                {status === "error" && (
                    <div role="alert" className="py-16 text-center">
                        <p>Couldn't load the projects.</p>
                        <button type="button" onClick={retry}>
                            Try again
                        </button>
                    </div>
                )}

                {status === "ready" && <ProjectGallery projects={projects} />}
            </section>
        </main>
    );
}
