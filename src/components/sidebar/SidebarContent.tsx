import { Fragment } from 'react';
import type { MenuItem, MenuView, ViewDirection } from '@/types/sidebar';
import SidebarMenuItem from '@components/sidebar/SidebarMenuItem';
import ImportExportView from '@components/sidebar/ImportExportView';
import ShortcutsView from '@components/sidebar/ShortcutsView';
import TableOfContentsView from '@components/sidebar/TableOfContentsView';
import CheatsheetView from '@components/sidebar/CheatsheetView';
import SettingsView from '@components/sidebar/settings/SettingsView';

interface SidebarContentProps {
    currentView: MenuView;
    // View before the last navigation, and where that navigation went (null: none since the sidebar opened)
    previousView: MenuView | null;
    direction: ViewDirection | null;
    mainMenuItems: MenuItem[];
    onMenuItemClick: (item: MenuItem) => void;
}

const SidebarContent = ({
    currentView,
    previousView,
    direction,
    mainMenuItems,
    onMenuItemClick
}: SidebarContentProps) => {
    const renderView = () => {
        switch (currentView) {
            case 'main':
                return (
                    <div className="sidebar-view">
                        {mainMenuItems.map((item) => (
                            <Fragment key={item.label}>
                                {item.separated && <hr className="sidebar-divider" />}
                                <SidebarMenuItem
                                    item={item}
                                    autoFocus={direction === 'back' && item.view !== undefined && item.view === previousView}
                                    onSelect={() => onMenuItemClick(item)}
                                />
                            </Fragment>
                        ))}
                    </div>
                );

            case 'toc':
                return <TableOfContentsView />;

            case 'cheatsheet':
                return <CheatsheetView />;

            case 'import-export':
                return <ImportExportView />;

            case 'shortcuts':
                return <ShortcutsView />;

            case 'settings':
                return <SettingsView />;
        }
    };

    // The key mounts a new page per view, so each one starts scrolled to the top and plays its entry
    return (
        <div key={currentView} className="sidebar-page panel-scroll" data-direction={direction ?? undefined}>
            {renderView()}
        </div>
    );
};

export default SidebarContent;
