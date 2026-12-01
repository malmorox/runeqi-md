import { useState } from 'react';
import {
    HiOutlineArrowPath,
    HiOutlineArrowsUpDown,
    HiOutlineBookOpen,
    HiOutlineCog6Tooth,
    HiOutlineCommandLine,
    HiOutlineInformationCircle,
    HiOutlineSwatch
} from 'react-icons/hi2';
import type { MenuView, MenuItem } from '@/types/sidebar';
import SidebarPanel from '@components/sidebar/SidebarPanel';
import ThemeSwitcher from '@components/ThemeSwitcher';
import AboutModal from '@components/ui/AboutModal';
import ResetApplicationModal from '@components/ui/ResetApplicationModal';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    const [currentView, setCurrentView] = useState<MenuView>('main');
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isResetOpen, setIsResetOpen] = useState(false);

    if (!isOpen) return null;

    const mainMenuItems: MenuItem[] = [
        {
            icon: HiOutlineBookOpen,
            label: 'Markdown Cheatsheet',
            description: 'Markdown syntax at a glance.',
            view: 'cheatsheet',
            hasSubview: true
        },
        {
            icon: HiOutlineCommandLine,
            label: 'Keyboard Shortcuts',
            description: 'View all available shortcuts.',
            view: 'shortcuts',
            hasSubview: true
        },
        {
            icon: HiOutlineArrowsUpDown,
            label: 'Import/Export',
            description: 'Import or export Markdown files.',
            view: 'import-export',
            hasSubview: true
        },
        {
            icon: HiOutlineSwatch,
            label: 'Theme',
            description: 'Switch between light and dark mode.',
            inlineComponent: <ThemeSwitcher />
        },
        {
            icon: HiOutlineCog6Tooth,
            label: 'Settings',
            description: 'General application preferences.',
            view: 'settings',
            hasSubview: true
        },
        {
            icon: HiOutlineArrowPath,
            label: 'Reset application',
            onClick: () => setIsResetOpen(true),
            separated: true
        },
        {
            icon: HiOutlineInformationCircle,
            label: 'About RuneQi',
            onClick: () => setIsAboutOpen(true)
        }
    ];

    return (
        <>
            <SidebarPanel
                currentView={currentView}
                mainMenuItems={mainMenuItems}
                onNavigate={setCurrentView}
                onClose={onClose}
            />
            {/* Outside the aside: on narrow windows the aside is fixed with its own z-index, which would hold the modals under it */}
            {isAboutOpen && <AboutModal onClose={() => setIsAboutOpen(false)} />}
            {isResetOpen && <ResetApplicationModal onClose={() => setIsResetOpen(false)} />}
        </>
    );
};

export default Sidebar;
