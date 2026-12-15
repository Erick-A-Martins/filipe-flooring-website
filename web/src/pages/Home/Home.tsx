import { Hero, ProjectsPreview, Services } from "@/pages/Home/components";

export default function Home() {
    return (
        <main>
            <Hero
                label="Quality Flooring Solutions"
                description="Professional flooring installation for your home or business in the Atlanta, GA area."
            >
                <span className="block font-bold">Beautiful Floors.</span>
                <span className="block text-wood font-bold">Built to Last.</span>
            </Hero>
            <Services />
            <ProjectsPreview />
        </main>
    );
}
