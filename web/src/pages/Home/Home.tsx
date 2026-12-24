import { Hero, ProjectsPreview, Services } from "@/pages/Home/components";
import { useTranslation } from "react-i18next";

export default function Home() {
    const { t } = useTranslation();

    return (
        <main>
            <Hero
                label={t("home.heroEyebrow")}
                description={t("home.heroDescription")}
            >
                <span className="block font-bold">{t("home.heroTitleLine1")}</span>
                <span className="block text-wood font-bold">{t("home.heroTitleLine2")}</span>
            </Hero>
            <Services />
            <ProjectsPreview />
        </main>
    );
}
