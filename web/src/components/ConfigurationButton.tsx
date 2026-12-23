import { LuSettings, LuX } from "react-icons/lu";
import { useTheme } from "@/components/theme-provider.tsx";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover.tsx";
import { useState } from "react";
import { useMediaQuery } from "react-responsive";
import { Button } from "@/components/ui/button.tsx";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet.tsx";
import { FiMonitor, FiMoon, FiSun } from "react-icons/fi";
import { cn } from "@/lib/utils";

function ThemeOptions() {
    const { theme, setTheme } = useTheme();

    const options = [
        { value: "light", label: "Light", Icon: FiSun },
        { value: "dark", label: "Dark", Icon: FiMoon },
        { value: "system", label: "System", Icon: FiMonitor },
    ] as const;

    return (
        <section aria-label="Theme settings">
            <p className="mb-2 font-medium">Theme</p>

            <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#f2efe8] p-1 dark:bg-brand-900">
                {options.map((option) => {
                    const Icon = option.Icon;
                    const selected = theme === option.value;

                    return (
                        <Button
                            key={option.value}
                            type="button"
                            size="default"
                            variant="ghost"
                            className={cn(
                                "h-11 min-w-0 gap-1 rounded-xl px-2 text-xs sm:text-sm",
                                selected
                                    ? "bg-brand-700 text-white shadow-sm hover:bg-brand-800 hover:text-white dark:bg-brand-500 dark:text-brand-900 dark:hover:bg-brand-400 dark:hover:text-brand-900"
                                    : "text-muted-foreground hover:bg-white/70 hover:text-foreground dark:text-paper/70 dark:hover:bg-brand-800 dark:hover:text-paper",
                            )}
                            aria-pressed={selected}
                            onClick={() => setTheme(option.value)}
                        >
                            <Icon aria-hidden="true" className="size-4" />
                            {option.label}
                        </Button>
                    );
                })}
            </div>
        </section>
    );
}

type ConfigurationButtonProps = {
    appearance?: "site" | "admin";
};

export function ConfigurationButton({ appearance = "site" }: ConfigurationButtonProps) {
    const [open, setOpen] = useState(false);
    const isMobile = useMediaQuery({ maxWidth: 767 });

    const trigger = (
        <Button
            type="button"
            variant="ghost"
            size="icon"
            className={cn(
                "size-12 rounded-full border shadow-sm ring-4 transition-colors",
                appearance === "admin"
                    ? "border-white/40 bg-white/10 text-white ring-white/10 hover:bg-white/20 hover:text-white dark:border-brand-500/50 dark:bg-brand-800 dark:text-wood dark:ring-brand-500/10 dark:hover:bg-brand-700 dark:hover:text-paper"
                    : "border-brand-700/40 bg-brand-500/5 text-brand-700 ring-brand-500/10 hover:bg-brand-500/10 hover:text-brand-800 dark:border-brand-400/60 dark:bg-brand-500/10 dark:text-brand-400 dark:ring-brand-500/15 dark:hover:bg-brand-500/20 dark:hover:text-brand-400",
            )}
            aria-label="Open settings"
        >
            <LuSettings className="size-6" />
        </Button>
    );

    if (isMobile) {
        return (
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger render={trigger} />
                <SheetContent
                    side="bottom"
                    className="rounded-t-3xl border-brand-200 bg-white px-6 pb-8 pt-4 dark:border-brand-700 dark:bg-brand-800 dark:text-paper"
                >
                    <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-[#d8d4ca] dark:bg-brand-700" />
                    <SheetHeader className="px-0 pb-4">
                        <SheetTitle className="text-xl font-semibold">Settings</SheetTitle>
                    </SheetHeader>

                    <ThemeOptions />

                    <p className="mt-5 text-xs text-muted-foreground dark:text-paper/60">
                        Your choice is saved on this device.
                    </p>
                    <Button
                        type="button"
                        className="mt-5 h-12 w-full rounded-full bg-brand-500 text-white shadow-md shadow-brand-700/20 hover:bg-brand-700 dark:bg-brand-500 dark:text-brand-900 dark:hover:bg-brand-400"
                        onClick={() => setOpen(false)}
                    >
                        Done
                    </Button>
                </SheetContent>
            </Sheet>
        );
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger render={trigger} />
            <PopoverContent align="end" side="bottom" sideOffset={12} className="relative w-[22rem] rounded-3xl border border-border bg-white p-5 dark:border-brand-700 dark:bg-brand-800 dark:text-paper">
                <span aria-hidden="true" className="pointer-events-none absolute -top-3 right-4 h-3 w-5 text-popover dark:text-brand-800">
                    <svg viewBox="0 0 20 12" className="block h-full w-full">
                        <path d="M1 12 10 1 19 12Z" fill="currentColor" />
                        <path d="M1 12 10 1 19 12" fill="none" className="stroke-border dark:stroke-brand-700" strokeWidth="1.5" />
                    </svg>
                </span>
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Settings</h2>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Close settings"
                        className="rounded-full bg-[#f2efe8] text-muted-foreground hover:bg-[#e8e3d9] dark:bg-brand-900 dark:text-paper/70 dark:hover:bg-brand-700 dark:hover:text-paper"
                        onClick={() => setOpen(false)}
                    >
                        <LuX className="size-4" />
                    </Button>
                </div>
                <ThemeOptions />
                <p className="text-xs text-muted-foreground dark:text-paper/60">
                    Your choice is saved on this device.
                </p>
            </PopoverContent>
        </Popover>

    );
}
