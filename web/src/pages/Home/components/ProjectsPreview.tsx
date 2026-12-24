import { Button } from "@/components/ui/button";
import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router";
import { SectionHeader } from "@/components";
import teste1 from "@/assets/images/projects/project-01/01.webp";
import teste2 from "@/assets/images/projects/project-02/01.webp";
import teste3 from "@/assets/images/projects/project-03/01.webp";
import teste4 from "@/assets/images/projects/project-04/01.webp";
import teste5 from "@/assets/images/projects/project-05/01.webp";
import { useTranslation } from "react-i18next";

const data = [
    {
        // key: 1,
        // alt: "alt imagem",
        image: teste1
    },
    {image: teste2},
    {image: teste3},
    {image: teste4},
    {image: teste5},
];

export function ProjectsPreview() {
    const { t } = useTranslation();
    return (
        <section className="flex flex-col p-12 gap-12">
            <div className="flex flex-col items-center md:flex-row gap-8 justify-between">

                <SectionHeader
                    title={t("home.recentProjects")}
                    description={t("home.projectsDescription")}
                    className="flex flex-col items-center md:items-start gap-3"
                />

                <div className="flex items-end">
                    <NavLink to="/our-work">
                        <Button variant="outline" className="bg-white cursor-pointer border-brand-700 dark:text-brand-800 dark:hover:bg-primary dark:shadow-md dark:shadow-brand-700" size="lg">
                            {t("home.viewMoreProjects")}
                            <FaLongArrowAltRight />
                        </Button>
                    </NavLink>
                </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
                {data.map(({ image }) => (
                    <div
                        key={image}
                        className="flex-1 basis-56 max-w-[300px] overflow-hidden rounded-xl shadow-md group"
                    >
                        <NavLink to="/our-work">
                            <img
                                src={image}
                                alt={t("home.projectImageAlt")}
                                className="
                                    h-full w-full
                                    object-cover
                                    transition-transform duration-400 ease-out
                                    group-hover:scale-107 motion-reduce:transition-none
                                    "
                            />
                        </NavLink>
                    </div>
                ))}
            </div>
        </section>
    );
}
