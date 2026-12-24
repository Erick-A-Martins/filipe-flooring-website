import { type ReactNode, useEffect, useState } from "react";
import type { Theme } from "@/components/theme-context";
import { ThemeContext } from "@/components/theme-context";

const STORAGE_KEY = "filipe-flooring-theme";

function readSavedTheme(): Theme {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY);

    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
        return savedTheme;
    }

    return "system";
}

type ThemeProviderProps = {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setThemeState] = useState<Theme>(readSavedTheme);

    useEffect(() => {
        const root = window.document.documentElement;
        const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");

        function applyTheme() {
            const useDarkTheme = theme === "dark" || (theme === "system" && systemPreference.matches);

            root.classList.toggle("dark", useDarkTheme);
            root.style.colorScheme = useDarkTheme ? "dark" : "light";
        }

        applyTheme();

        if (theme === "system") {
            systemPreference.addEventListener("change", applyTheme);

            return () => {
                systemPreference.removeEventListener("change", applyTheme);
            };
        }
    }, [theme]);

    function setTheme(nextTheme: Theme) {
        window.localStorage.setItem(STORAGE_KEY, nextTheme);
        setThemeState(nextTheme);
    }

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
