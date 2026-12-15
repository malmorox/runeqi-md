import React from 'react';
import type { IconType } from 'react-icons';

export type MenuView = 'main' | 'toc' | 'cheatsheet' | 'shortcuts' | 'settings' | 'import-export';

// Entering a view from the menu, or going back to it
export type ViewDirection = 'forward' | 'back';

export interface MenuItem {
    icon: IconType;
    label: string;
    description?: string;
    onClick?: () => void;
    view?: MenuView;
    hasSubview?: boolean;
    inlineComponent?: React.ReactNode;
    disabled?: boolean;
    // Draws a divider before the row
    separated?: boolean;
}
