import { NavLink } from "react-router";
import { logo, logo_v2 } from "@/assets/images";
import { Button } from "@/components/ui/button";
import { LuMenu } from "react-icons/lu";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ContactButton } from "@/components/ContactButton";
import { ConfigurationButton } from "@/components/ConfigurationButton.tsx";
import { useTranslation } from "react-i18next";

const links = [
    { to: "/", labelKey: "nav.home" },
    { to: "/our-work", labelKey: "nav.ourWork" },
    { to: "/our-lvp-colors", labelKey: "nav.lvpColors" },
    { to: "/reviews", labelKey: "nav.reviews" },
    { to: "/contact", labelKey: "nav.contact" },
] as const;

export function Header() {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);

    return (
        <header className="flex justify-between px-8 lg:px-16 py-4  relative z-10 bg-card dark:bg-brand-800 shadow-lg">

            <NavLink className="hidden lg:flex" to="/" aria-label={t("header.homeLink")}>
                <img src={logo} alt={t("brand.logoAlt")} width={80} height={80}/>
            </NavLink>

            <nav className="hidden lg:flex items-center gap-8" aria-label={t("nav.mainAria")}>
                {links.map(({ to, labelKey }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === "/"}
                        className={({ isActive }) =>
                            cn(
                                'relative py-2 font-medium transition-colors',
                                'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:bg-primary dark:after:bg-wood',
                                'after:transition-transform after:duration-300 motion-reduce:after:transition-none',
                                isActive
                                    ? 'text-primary dark:text-wood after:scale-x-100'
                                    : 'after:scale-x-0 hover:text-primary dark:hover:text-wood hover:after:scale-x-100',
                            )
                        }
                    >
                        {t(labelKey)}
                    </NavLink>
                ))}
            </nav>

            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger
                    render={
                        <Button variant="ghost" size="icon" className="my-auto lg:hidden" aria-label={t("header.openMenu")} />
                    }
                >
                    <LuMenu className="size-6" />
                </SheetTrigger>

                <SheetContent className="flex flex-col justify-between py-12" side="right">
                    <SheetTitle className="sr-only">{t("header.menu")}</SheetTitle>
                    <nav aria-label={t("nav.mobileAria")} className="mt-4 flex flex-col gap-1 px-4">
                        {links.map(({ to, labelKey }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={to === "/"}
                                onClick={() => setOpen(false)}
                                className={({ isActive }) =>
                                    `rounded-lg px-3 py-3 text-lg font-medium ${
                                        isActive ? "bg-primary/10 text-primary" : "hover:bg-muted"
                                    }`
                                }
                            >
                                {t(labelKey)}
                            </NavLink>
                        ))}
                    </nav>

                </SheetContent>
            </Sheet>

            <NavLink to="/" className="flex justify-center items-center gap-2 sm:gap-4 lg:hidden" aria-label={t("header.homeLink")}>
                <img src={logo_v2} alt={t("brand.logoAlt")} className="h-12 w-auto md:h-14"/>
                <div className="hidden sm:flex sm:flex-col">
                    <span className="text-xl sm:text-3xl lg:text-4xl font-semibold">
                        FILIPE
                    </span>
                    <span className="text-xs sm:text-sm font-medium tracking-[0.5rem] text-wood">
                        FLOORING
                    </span>
                </div>
            </NavLink>

            <div className="flex items-center lg:hidden">
                <ConfigurationButton />
            </div>

            <div className="hidden sm:flex items-center gap-4 ">
                <div className="hidden lg:block">
                    <ConfigurationButton />
                </div>

                <ContactButton />
            </div>

        </header>
    );
}
