
import { NavLink } from "react-router";
import { VscLocation } from "react-icons/vsc";
import { FaInstagram } from "react-icons/fa";
import { LuMail } from "react-icons/lu";
import { IconButton } from "./IconButton";
import { ContactButton } from "@/components/ContactButton";
import { logo } from "@/assets/images";
import { useTranslation } from "react-i18next";

export function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="flex flex-col items-center justify-between gap-[3rem] bg-brand-800 px-8 py-16 text-paper">

            <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
                <div className="flex flex-col gap-6">
                    <div className="flex justify-center items-center gap-4">
                        <NavLink to="/">
                            <img src={logo} alt={t("brand.logoAlt")} width={100} height={100}/>
                        </NavLink>

                        <div>
                            <span className="block text-3xl lg:text-4xl font-semibold">
                                FILIPE
                            </span>
                                <span className="block text-sm font-medium tracking-[0.5rem] text-wood">
                                FLOORING
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-center items-center gap-2">
                        <VscLocation className="size-5 text-wood" aria-hidden="true" />
                        <span className="text-xs md:text-base font-light">{t("footer.location")}</span>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-16 lg:gap-32">
                    <div className="flex flex-col items-center lg:items-start gap-4">
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-semibold">{t("footer.navigate")}</span>
                            <span className="flex bg-wood w-[20px] h-[3px] rounded-full"></span>
                        </div>
                        <nav className="flex flex-col gap-3" aria-label={t("nav.mainAria")}>
                            <NavLink className="font-light hover:text-wood transition-colors duration-300" to="/our-work">{t("nav.ourWork")}</NavLink>
                            <NavLink className="font-light hover:text-wood transition-colors duration-300" to="/our-lvp-colors">{t("nav.lvpColors")}</NavLink>
                            <NavLink className="font-light hover:text-wood transition-colors duration-300" to="/reviews">{t("nav.reviews")}</NavLink>
                            <NavLink className="font-light hover:text-wood transition-colors duration-300" to="/contact">{t("nav.contact")}</NavLink>
                        </nav>
                    </div>

                    <div className="flex flex-col items-center lg:items-start gap-4">
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-semibold">{t("footer.servicesTitle")}</span>
                            <span className="flex bg-wood w-[20px] h-[3px] rounded-full"></span>
                        </div>

                        <div className="flex flex-col gap-3">
                            <span className="font-light">{t("footer.lvpInstallation")}</span>
                            <span className="font-light">{t("footer.hardwoodFlooring")}</span>
                            <span className="font-light">{t("footer.laminateFlooring")}</span>
                            <span className="font-light">{t("footer.stairInstallation")}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center lg:items-start gap-4">
                    <div className="flex items-center gap-3">
                        <span className="text-lg font-semibold">{t("footer.followUs")}</span>
                        <span className="flex bg-wood w-[20px] h-[3px] rounded-full"></span>
                    </div>

                    <div className="flex gap-3">
                        <IconButton
                            href="https://www.instagram.com/filipeflooring"
                            label={t("footer.instagram")}
                        >
                            <FaInstagram className="block size-5 transition-colors duration-300 group-hover:text-wood" aria-hidden="true" />
                        </IconButton>

                        <IconButton
                            href="mailto:filipeflooring@gmail.com"
                            label={t("footer.email")}
                        >
                            <LuMail className="block size-5 transition-colors duration-300 group-hover:text-wood" aria-hidden="true" />
                        </IconButton>
                    </div>

                    <ContactButton />

                </div>
            </div>

            <hr className="w-full h-[1px] border-none bg-[#6b6b6b]" />

            <div className="text-xs md:text-base mr-auto text-[#b7b7b7]">
                {t("footer.copyright", { year: new Date().getFullYear() })}
            </div>

        </footer>
    );
}
