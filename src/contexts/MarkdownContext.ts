import { createContext } from "react";

type MarkdownContextType = {
    markdown: string;
    setMarkdown: (value: string) => void;
};

export const MarkdownContext = createContext<MarkdownContextType | undefined>(undefined);
