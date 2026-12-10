import { NavLink } from "react-router";
import logo from "@/assets/images/logo.webp";
import logoV2 from "@/assets/images/logo-v2.webp";
import { Button } from "@/components/ui/button.tsx";
import { FaLongArrowAltRight } from "react-icons/fa";
import { LuMenu, LuMoon } from "react-icons/lu";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet.tsx";
import { cn } from "@/lib/utils.ts";

const links = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/gallery", label: "Gallery" },
    { to: "/our-materials", label: "Our Materials" },
    { to: "/reviews", label: "Reviews" },
    { to: "/contact", label: "Contact" },
]

export function Header() {

    const [open, setOpen] = useState(false);

    return (
        <header className="flex justify-between px-8 lg:px-16 py-4">

            <NavLink className="hidden lg:flex" to="/" aria-label="Filipe Flooring, home">
                <img src={logo} alt="Logo image" width={80} height={80}/>
            </NavLink>

            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
                {links.map(({ to, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === "/"}
                        className={({ isActive }) =>
                            cn(
                                'relative py-2 font-medium transition-colors',
                                'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:bg-primary',
                                'after:transition-transform after:duration-300 motion-reduce:after:transition-none',
                                isActive
                                    ? 'text-primary after:scale-x-100'
                                    : 'after:scale-x-0 hover:text-primary hover:after:scale-x-100',
                            )
                        }
                    >
                        {label}
                    </NavLink>
                ))}
            </nav>

            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger
                    render={
                        <Button variant="ghost" size="icon" className="my-auto lg:hidden" aria-label="Open menu" />
                    }
                >
                    <LuMenu className="size-6" />
                </SheetTrigger>

                <SheetContent className="flex flex-col justify-between py-12" side="right">
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                    <nav aria-label="Mobile" className="mt-4 flex flex-col gap-1 px-4">
                        {links.map(({ to, label }) => (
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
                                {label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex justify-center items-center gap-4 px-4">
                        <div className="inline-block border rounded-full p-3 border-[#6b6b6b]">
                            <LuMoon />
                        </div>
                        <Button className="cursor-pointer shadow-md shadow-brand-700" size="lg">
                            Get a Free Estimate
                            <FaLongArrowAltRight />
                        </Button>
                    </div>
                </SheetContent>
            </Sheet>

            <NavLink to="/" className="flex justify-center items-center gap-4 lg:hidden" aria-label="Filipe Flooring, home">
                <img src={logoV2} alt="Logo image" className="h-12 w-auto md:h-14"/>
                <div>
                    <span className="block text-3xl lg:text-4xl font-semibold">
                        FILIPE
                    </span>
                    <span className="block text-sm font-medium tracking-[0.5rem] text-wood">
                        FLOORING
                    </span>
                </div>
            </NavLink>

            <div className="hidden sm:flex items-center gap-4 ">
                <div className="inline-block border rounded-full p-3 border-[#6b6b6b]">
                    <LuMoon />
                </div>
                <Button className="cursor-pointer shadow-md shadow-brand-700" size="lg">
                    Get a Free Estimate
                    <FaLongArrowAltRight />
                </Button>
            </div>

        </header>
    );
}
