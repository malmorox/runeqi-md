import { useState, useEffect } from 'react';
import { FaFolder } from 'react-icons/fa6';
import { SlOptions } from "react-icons/sl";
import ToolbarToggleButton from '@components/ui/ToolbarToggleButton';
import FormattingButtonGroup from '@components/ui/FormattingButtonGroup';
import ActiveFileName from '@components/ui/ActiveFileName';
import ViewModeSwitcher from '@components/ui/ViewModeSwitcher';
import { useToolbarButtons } from '@hooks/toolbar/useToolbarButtons';
import { useEditor } from "@hooks/useEditor";
import { useViewMode } from "@hooks/useViewMode";
import { useEditorShortcuts } from '@hooks/editor/useEditorShortcuts';
import type { ToolbarButton } from '@/types/toolbar';
import type { ShortcutId } from '@/types/shortcut';


interface MarkdownToolbarProps {
    onSidebarToggle: () => void;
    isSidebarOpen: boolean;
    onExplorerToggle: () => void;
    isExplorerOpen: boolean;
}

const Toolbar = ({ onSidebarToggle, isSidebarOpen, onExplorerToggle, isExplorerOpen }: MarkdownToolbarProps) => {
    const [openDropdown, setOpenDropdown] = useState<ShortcutId | null>(null);
    const { editorInstance, undo, redo, canUndo, canRedo } = useEditor();
    const { viewMode } = useViewMode();

    const isEditorVisible = viewMode === 'editor' || viewMode === 'split';
    const closeDropdown = () => setOpenDropdown(null);

    const toolbarButtons = useToolbarButtons({ closeDropdown });

    // Shared by the button click and its keyboard shortcut, so both always do the same
    const handleButton = (button: ToolbarButton) => {
        if (button.type === 'action') {
            closeDropdown();
            button.onClick();
        } else {
            setOpenDropdown((prev) => (prev === button.name ? null : button.name));
        }
    };

    useEditorShortcuts((id) => {
        const button = toolbarButtons.find((b) => b.name === id);
        if (button) handleButton(button);
    });

    // Escape closes the open dropdown and gives the focus back to the editor.
    // Captured before Monaco, which would otherwise use it to clear the selection and keep the dropdown open
    useEffect(() => {
        if (!openDropdown) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            setOpenDropdown(null);
            editorInstance?.focus();
        };

        document.addEventListener('keydown', handleEscape, true);
        return () => document.removeEventListener('keydown', handleEscape, true);
    }, [openDropdown, editorInstance]);

    // A press outside closes the open dropdown. Captured on pointerdown so it still counts when Monaco stops the event
    // or the browser skips the mouse events (disabled buttons). Dropdown slots are excluded: their own buttons
    // toggle or switch the dropdown on click, so closing it first would make the same button reopen it
    useEffect(() => {
        if (!openDropdown) return;

        const handlePressOutside = (event: PointerEvent) => {
            if (event.target instanceof Element && event.target.closest('[data-dropdown-slot]')) return;
            setOpenDropdown(null);
        };

        document.addEventListener('pointerdown', handlePressOutside, true);
        return () => document.removeEventListener('pointerdown', handlePressOutside, true);
    }, [openDropdown]);

    return (
        // Columnas: explorador | botones de formato | nombre del archivo | vista | opciones.
        // Los botones ocupan siempre todo su ancho en una sola fila y el nombre se queda con el espacio que sobre:
        // se acorta con "..." e incluso desaparece antes de que nada se salga de la pantalla.
        <div className="toolbar">
            <ToolbarToggleButton
                icon={FaFolder}
                isActive={isExplorerOpen}
                onClick={onExplorerToggle}
                title="Toggle explorer"
            />
            
            {isEditorVisible && (
                <FormattingButtonGroup
                    buttons={toolbarButtons}
                    openDropdown={openDropdown}
                    onButtonClick={handleButton}
                    undo={undo}
                    redo={redo}
                    canUndo={canUndo}
                    canRedo={canRedo}
                />
            )}

            {/* Columna fija: aunque no haya botones de formato (solo preview), el nombre sigue a la derecha */}
            <div className="toolbar-file-name-slot">
                <ActiveFileName />
            </div>
            <ViewModeSwitcher />
            <ToolbarToggleButton
                icon={SlOptions}
                isActive={isSidebarOpen}
                onClick={onSidebarToggle}
                title="Toggle sidebar"
            />
        </div>
    );
};

export default Toolbar;