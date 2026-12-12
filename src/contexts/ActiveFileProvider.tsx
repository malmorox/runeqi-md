import { useState } from "react";
import { ActiveFileContext } from "@contexts/ActiveFileContext";

export const ActiveFileProvider = ({ children }: { children: React.ReactNode }) => {
    const [activeFileId, setActiveFileId] = useState<string | null>(null);

    return (
        <ActiveFileContext.Provider value={{ activeFileId, setActiveFileId }}>
            {children}
        </ActiveFileContext.Provider>
    );
}