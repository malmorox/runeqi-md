import { useState } from "react";
import { MarkdownContext } from "@contexts/MarkdownContext";

export const MarkdownProvider = ({ children }: { children: React.ReactNode }) => {
    const [markdown, setMarkdown] = useState<string>("");

    return (
        <MarkdownContext.Provider value={{ markdown, setMarkdown }}>
        {children}
        </MarkdownContext.Provider>
    );
}