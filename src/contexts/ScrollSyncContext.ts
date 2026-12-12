import { createContext } from "react";
import type { editor } from "monaco-editor";

type ScrollSyncContextType = {
    registerEditor: (codeEditor: editor.IStandaloneCodeEditor) => void;
    registerPreview: (element: HTMLElement | null) => (() => void) | undefined;
    invalidateAnchors: () => void;
};

export const ScrollSyncContext = createContext<ScrollSyncContextType | undefined>(undefined);
