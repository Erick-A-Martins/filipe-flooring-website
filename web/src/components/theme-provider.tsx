import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";

type ThemeContextValue = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
};

const STORAGE_KEY = "filipe-flooring-theme";

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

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

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme needs to be used inside ThemeProvider");
    }

    return context;
}
