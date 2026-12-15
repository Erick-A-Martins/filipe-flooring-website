import { ProjectGallery } from "@/pages/Gallery/components/ProjectGallery.tsx";
import { projects } from "@/data/projects.ts";
import { SectionHeader } from "@/components";

export default function Gallery() {
    return (
        <main>
            <section className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 xl:px-10 xl:py-14">
                <SectionHeader
                    title="Our Projects"
                    description="A look at some of the flooring projects we've completed."
                    className="flex flex-col items-center md:items-start gap-3 mb-12"
                />
                <ProjectGallery projects={projects} />
            </section>
        </main>
    );
}
