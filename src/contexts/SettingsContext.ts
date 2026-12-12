import { createContext } from "react";
import type { AppSettings } from "@/types/settings";
import type { DeepPartial } from "@/types/utility";

type SettingsContextType = {
    settings: AppSettings;
    updateSettings: (patch: DeepPartial<AppSettings>) => void;
    resetSettings: () => void;
};

export const SettingsContext = createContext<SettingsContextType | undefined>(undefined);
