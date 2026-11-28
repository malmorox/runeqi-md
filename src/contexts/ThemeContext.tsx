import { createContext, useEffect, useState } from "react";
import type { Theme } from "@/types/theme";
import { DEFAULT_THEME } from "@constants/theme";
import { THEME_STORAGE_KEY } from "@constants/storageKeys";

type ThemeContextType = {
    theme: Theme;
    setTheme: (t: Theme) => void;
};

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const isTheme = (value: unknown): value is Theme => value === "dark" || value === "light";

// Storage can be blocked (private mode, cleared site data): the default theme is used then
function loadTheme(): Theme {
    try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        return isTheme(stored) ? stored : DEFAULT_THEME;
    } catch {
        return DEFAULT_THEME;
    }
}

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [theme, setTheme] = useState<Theme>(loadTheme);

    useEffect(() => {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // Not saved: the theme still applies until the page is reloaded
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
