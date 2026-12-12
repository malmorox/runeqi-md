import { createContext } from "react";
import type { AlertItem, Notify } from "@/types/alert";

export type AlertsContextType = {
    success: Notify;
    error: Notify;
    warning: Notify;
    info: Notify;
    dismiss: (id: number) => void;
};

export const AlertsContext = createContext<AlertsContextType | undefined>(undefined);
// The visible alerts have their own context: components that only raise alerts don't re-render when the list changes
export const AlertListContext = createContext<AlertItem[] | undefined>(undefined);
