import { useState } from 'react';
import type { MenuItem, MenuView, ViewDirection } from '@/types/sidebar';
import SidebarHeader from '@components/sidebar/SidebarHeader';
import SidebarContent from '@components/sidebar/SidebarContent';

interface SidebarPanelProps {
    currentView: MenuView;
    mainMenuItems: MenuItem[];
    onNavigate: (view: MenuView) => void;
    onClose: () => void;
}

// The open sidebar. It's mounted on every opening, so the last view shows again without moving the focus or animating:
// both only happen on the navigations made since then
const SidebarPanel = ({ currentView, mainMenuItems, onNavigate, onClose }: SidebarPanelProps) => {
    const [previousView, setPreviousView] = useState<MenuView | null>(null);

    const direction: ViewDirection | null = previousView === null
        ? null
        : currentView === 'main' ? 'back' : 'forward';

    const navigate = (view: MenuView) => {
        setPreviousView(currentView);
        onNavigate(view);
    };

    const handleMenuItemClick = (item: MenuItem) => {
        if (item.hasSubview && item.view) {
            navigate(item.view);
        } else if (item.onClick) {
            item.onClick();
        }
    };

    return (
        <aside aria-label="Menu" className="side-panel sidebar">
            <SidebarHeader
                currentView={currentView}
                autoFocusBack={direction === 'forward'}
                onBack={() => navigate('main')}
                onClose={onClose}
            />
            <SidebarContent
                currentView={currentView}
                previousView={previousView}
                direction={direction}
                mainMenuItems={mainMenuItems}
                onMenuItemClick={handleMenuItemClick}
            />
        </aside>
    );
};

export default SidebarPanel;
