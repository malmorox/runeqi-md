import { createContext, useEffect, useState } from "react";
import type { ViewMode } from "@/types/viewMode";
import { DEFAULT_VIEW_MODE } from "@constants/viewModes";
import { VIEW_MODE_STORAGE_KEY } from "@constants/storageKeys";

type ViewModeContextType = {
    viewMode: ViewMode;
    setViewMode: (mode: ViewMode) => void;
};

export const ViewModeContext = createContext<ViewModeContextType | undefined>(undefined);

const isViewMode = (value: unknown): value is ViewMode =>
    value === "split" || value === "editor" || value === "preview";

// Storage can be blocked (private mode, cleared site data): the default view is used then
function loadViewMode(): ViewMode {
    try {
        const stored = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
        return isViewMode(stored) ? stored : DEFAULT_VIEW_MODE;
    } catch {
        return DEFAULT_VIEW_MODE;
    }
}

export const ViewModeProvider = ({ children }: { children: React.ReactNode }) => {
    const [viewMode, setViewMode] = useState<ViewMode>(loadViewMode);

    useEffect(() => {
        try {
            localStorage.setItem(VIEW_MODE_STORAGE_KEY, viewMode);
        } catch {
            // Not saved: the view still applies until the page is reloaded
        }
    }, [viewMode]);

    return (
        <ViewModeContext.Provider value={{ viewMode, setViewMode }}>
            {children}
        </ViewModeContext.Provider>
    );
}
