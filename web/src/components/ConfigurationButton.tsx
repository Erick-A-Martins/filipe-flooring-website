import { LuCheck, LuSettings, LuX } from "react-icons/lu";
import { useTheme } from "@/components/theme-provider.tsx";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover.tsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "react-responsive";
import { Button } from "@/components/ui/button.tsx";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet.tsx";
import { FiMonitor, FiMoon, FiSun } from "react-icons/fi";
import { cn } from "@/lib/utils";

function ThemeOptions() {
    const { t } = useTranslation();
    const { theme, setTheme } = useTheme();

    const options = [
        { value: "light", labelKey: "settings.light", Icon: FiSun },
        { value: "dark", labelKey: "settings.dark", Icon: FiMoon },
        { value: "system", labelKey: "settings.system", Icon: FiMonitor },
    ] as const;

    return (
        <section aria-label={t("settings.theme")}>
            <p className="mb-2 font-medium">{t("settings.theme")}</p>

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
                            {t(option.labelKey)}
                        </Button>
                    );
                })}
            </div>
        </section>
    );
}

const languages = [
    { code: "en", label: "English", short: "EN" },
    { code: "es", label: "Español", short: "ES" },
    { code: "pt", label: "Português", short: "PT" },
    { code: "fr", label: "Français", short: "FR" },
    { code: "hi", label: "हिन्दी", short: "HI" },
    { code: "it", label: "Italiano", short: "IT" },
    { code: "ko", label: "한국어", short: "KO" },
    { code: "vi", label: "Tiếng Việt", short: "VI" },
    { code: "zh", label: "中文", short: "ZH" },
] as const;

function LanguageOptions() {
    const { i18n, t } = useTranslation();
    const currentLanguage = i18n.resolvedLanguage?.split("-")[0] ?? "en";

    return (
        <section aria-label={t("settings.language")}>
            <p className="mb-2 font-medium">{t("settings.language")}</p>

            <div className="max-h-56 space-y-2 overflow-y-auto overflow-x-hidden overscroll-contain px-1 py-0.5
                [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {languages.map((language) => {
                    const selected = currentLanguage === language.code;

                    return (
                        <Button
                            key={language.code}
                            type="button"
                            variant="ghost"
                            aria-pressed={selected}
                            onClick={() => void i18n.changeLanguage(language.code)}
                            className={cn(
                                "h-14 w-full justify-start gap-3 rounded-2xl border px-4 text-left transition-colors",
                                "focus-visible:ring-2 focus-visible:ring-brand-500 focus:visible:ring-offset-2",
                                "dark:focus-visible:ring-brand-400 dark:focus-visible:ring-offset-brand-800",
                                selected
                                    ? "border-brand-600 bg-[#eef5ef] text-brand-900 ring-1 ring-brand-600/20 hover:bg-[#e5efe6] dark:border-brand-400 " +
                                    "dark:bg-brand-700/60 dark:text-paper dark:ring-brand-400/30 dark:hover:bg-brand-700"
                                    : "border-muted-foreground bg-white text-brand-900 hover:border-brand-500/50 hover:bg-brand-50" +
                                    "dark:border-brand-700 dark:bg-brand-900 dark:text-paper dark:hover:border-brand-500/50 dark:hover:bg-brand-800",
                            )}
                        >
                            <span className={cn(
                                "grid size-10 shrink-0 place-items-center rounded-xl text-sm font-bold",
                                selected
                                    ? "bg-brand-700 text-white dark:bg-brand-500 dark:text-brand-900"
                                    : "bg-brand-500/10 text-brand-800 dark:bg-brand-700 dark:text-primary",
                            )}>
                                {language.short}
                            </span>
                            <span className="min-w-0 flex-1 truncate">
                                {language.label}
                            </span>

                            {selected && <LuCheck aria-hidden="true" className="size-5" />}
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
    const { t } = useTranslation();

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
            aria-label={t("settings.open")}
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
                    className="flex flex-col gap-4 justify-between rounded-t-3xl border-brand-200 bg-white px-6 pb-8 pt-4 dark:border-brand-700 dark:bg-brand-800 dark:text-paper"
                >
                    <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-[#d8d4ca] dark:bg-brand-700" />
                    <SheetHeader className="px-0 pb-4">
                        <SheetTitle className="text-xl font-semibold">{t("settings.title")}</SheetTitle>
                    </SheetHeader>

                    <ThemeOptions />
                    <LanguageOptions />

                    <p className="mt-5 text-xs text-muted-foreground dark:text-paper/60">
                        {t("settings.warn")}
                    </p>
                    <Button
                        type="button"
                        className="mt-5 h-12 w-full rounded-full bg-brand-500 text-white shadow-md shadow-brand-700/20 hover:bg-brand-700 dark:bg-brand-500 dark:text-brand-900 dark:hover:bg-brand-400"
                        onClick={() => setOpen(false)}
                    >
                        {t("settings.button")}
                    </Button>
                </SheetContent>
            </Sheet>
        );
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger render={trigger} />
            <PopoverContent align="end" side="bottom" sideOffset={24} className="relative w-[22rem] rounded-3xl border border-border bg-white p-5 dark:border-brand-700 dark:bg-brand-800 dark:text-paper">
                <span aria-hidden="true" className="pointer-events-none absolute -top-3 right-4 h-3 w-5 text-popover dark:text-brand-800">
                    <svg viewBox="0 0 20 12" className="block h-full w-full">
                        <path d="M1 12 10 1 19 12Z" fill="currentColor" />
                        <path d="M1 12 10 1 19 12" fill="none" className="stroke-border dark:stroke-brand-700" strokeWidth="1.5" />
                    </svg>
                </span>
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">{t("settings.title")}</h2>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={t("settings.close")}
                        className="rounded-full bg-[#f2efe8] text-muted-foreground hover:bg-[#e8e3d9] dark:bg-brand-900 dark:text-paper/70 dark:hover:bg-brand-700 dark:hover:text-paper"
                        onClick={() => setOpen(false)}
                    >
                        <LuX className="size-4" />
                    </Button>
                </div>
                <ThemeOptions />
                <LanguageOptions />
                <p className="text-xs text-muted-foreground dark:text-paper/60">
                    {t("settings.warn")}
                </p>
            </PopoverContent>
        </Popover>

    );
}
