import { createContext } from "react";
import type { Theme } from "@/types/theme";

type ThemeContextType = {
    theme: Theme;
    setTheme: (t: Theme) => void;
};

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
