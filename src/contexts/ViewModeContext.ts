import { createContext } from "react";
import type { ViewMode } from "@/types/viewMode";

type ViewModeContextType = {
    viewMode: ViewMode;
    setViewMode: (mode: ViewMode) => void;
};

export const ViewModeContext = createContext<ViewModeContextType | undefined>(undefined);
