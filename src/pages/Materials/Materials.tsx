import { LvpColors, WhyChooseLvp } from "@/pages/Materials/components";
import { FeaturesCard } from "@/components";
import { features } from "@/pages/Materials/data";

export default function Materials() {
    return (
        <main className="bg-paper">
            <FeaturesCard
                className="mx-auto w-full max-w-[1400px] px-5 pt-12 md:px-10"
                features={features}
            />
            <LvpColors />
            <WhyChooseLvp />
        </main>
    );
}
