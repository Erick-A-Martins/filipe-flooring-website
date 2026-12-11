import heroImage from "@/assets/images/hero.webp";

export function ContactHero() {
    return (
        <section
            className="flex items-center px-6 lg:px-12 relative min-h-[650px] bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-800 via-brand-800/80 to-transparent"></div>

            <div className="flex flex-col gap-8 max-w-[700px] relative z-10">

                <div className="flex gap-4 items-center">
                    <span className="flex bg-wood w-[25px] md:w-[50px] h-[3px] rounded-full"></span>
                    <span className="text-sm md:text-lg text-wood">Contact Us</span>
                </div>

                <div className="flex flex-col gap-6">
                    <h1 className="text-4xl md:text-5xl lg:text-7xl text-paper">
                        <span className="block font-bold">Get in Touch</span>
                        <span className="block font-bold">with <span className="text-wood">FILIPE Flooring</span> </span>
                    </h1>
                    <p className="text-base md:text-xl lg:text-2xl font-light text-paper">
                        Have a project in mind? We're here to help! Contact us for a free estimate, ask questions,
                        or schedule an in-person visit.
                    </p>
                </div>

            </div>
        </section>
    );
}
