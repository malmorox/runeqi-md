import { createContext } from "react";
import type { editor } from 'monaco-editor';
import type { Monaco } from '@monaco-editor/react';

type EditorContextType = {
    editorInstance: editor.IStandaloneCodeEditor | null;
    monaco: Monaco | null;
    setEditorInstance: (editor: editor.IStandaloneCodeEditor, monaco: Monaco) => void;
    insertMarkdown: (text: string, offset?: number) => void;
    wrapSelection: (before: string, after: string, placeholder: string) => void;
    undo: () => void;
    redo: () => void;
    clearEditor: () => void;
    canUndo: boolean;
    canRedo: boolean;
    loadFileModel: (fileId: string, content: string) => void;
    disposeFileModel: (fileId: string) => void;
};

export const EditorContext = createContext<EditorContextType | undefined>(undefined);
