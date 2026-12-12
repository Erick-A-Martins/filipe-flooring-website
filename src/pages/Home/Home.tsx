import { Projects, Services } from "@/pages/Home/components";
import { Hero } from "@/components";

export default function Home() {
    return (
        <>
            <Hero
                label="Quality Flooring Solutions"
                description="Professional flooring installation for your home or business in the Atlanta, GA area."
                showExtraContent={true}
            >
                <span className="block font-bold">Beautiful Floors.</span>
                <span className="block text-wood font-bold">Built to Last.</span>
            </Hero>
            <Services />
            <Projects />
        </>
    );
}
