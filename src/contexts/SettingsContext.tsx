import React, { createContext, useCallback, useEffect, useState } from "react";
import type { AppSettings } from "@/types/settings";
import type { DeepPartial } from "@/types/utility";
import { DEFAULT_SETTINGS } from "@constants/defaultSettings";
import { SETTINGS_STORAGE_KEY } from "@constants/storageKeys";
import { deepMerge } from "@utils/deepMerge";

type SettingsContextType = {
    settings: AppSettings;
    updateSettings: (patch: DeepPartial<AppSettings>) => void;
    resetSettings: () => void;
};

export const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

function loadSettings(): AppSettings {
    try {
        const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (!stored) return DEFAULT_SETTINGS;
        return deepMerge(DEFAULT_SETTINGS, JSON.parse(stored) as DeepPartial<AppSettings>);
    } catch {
        return DEFAULT_SETTINGS;
    }
}

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
    const [settings, setSettings] = useState<AppSettings>(loadSettings);

    useEffect(() => {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    }, [settings]);

    const updateSettings = useCallback((patch: DeepPartial<AppSettings>) => {
        setSettings(prev => deepMerge(prev, patch));
    }, []);

    // A consent choice is the user's, so resetting preferences never changes it
    const resetSettings = useCallback(() => {
        const next = { ...DEFAULT_SETTINGS, privacy: settings.privacy };
        setSettings(next);
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
    }, [settings.privacy]);

    return (
        <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
            {children}
        </SettingsContext.Provider>
    );
}