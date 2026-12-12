import { createContext } from "react";

type ActiveFileContextType = {
    activeFileId: string | null;
    setActiveFileId: (id: string | null) => void;
};

export const ActiveFileContext = createContext<ActiveFileContextType | undefined>(undefined);
