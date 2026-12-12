import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MarkdownProvider } from "@contexts/MarkdownProvider";
import { SettingsProvider } from "@contexts/SettingsProvider";
import { EditorProvider } from "@contexts/EditorProvider";
import { ThemeProvider } from "@contexts/ThemeProvider";
import { ViewModeProvider } from "@contexts/ViewModeProvider";
import { ActiveFileProvider } from "@contexts/ActiveFileProvider";
import { AlertsProvider } from "@contexts/AlertsProvider";
import App from './App.tsx'
import '@utils/monaco'
import './index.css'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ThemeProvider>
        <ViewModeProvider>
        <AlertsProvider>
        <SettingsProvider>
        <MarkdownProvider>
        <EditorProvider>
        <ActiveFileProvider>
            <App />
        </ActiveFileProvider>
        </EditorProvider>
        </MarkdownProvider>
        </SettingsProvider>
        </AlertsProvider>
        </ViewModeProvider>
        </ThemeProvider>
    </StrictMode>,
)
