import { useState } from 'react';
import { FaKeyboard, FaPalette } from 'react-icons/fa';
import { FaArrowRotateLeft, FaCircleInfo, FaFloppyDisk, FaGear } from 'react-icons/fa6';
import { IoBook } from 'react-icons/io5';
import { MdToc } from 'react-icons/md';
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
            icon: MdToc,
            label: 'Table of Contents',
            description: 'Jump to any heading of the current file.',
            view: 'toc',
            hasSubview: true
        },
        {
            icon: IoBook,
            label: 'Markdown Cheatsheet',
            description: 'Markdown syntax at a glance.',
            view: 'cheatsheet',
            hasSubview: true
        },
        {
            icon: FaKeyboard,
            label: 'Keyboard Shortcuts',
            description: 'View all available shortcuts.',
            view: 'shortcuts',
            hasSubview: true
        },
        {
            icon: FaFloppyDisk,
            label: 'Import/Export',
            description: 'Import or export Markdown files.',
            view: 'import-export',
            hasSubview: true
        },
        {
            icon: FaPalette,
            label: 'Theme',
            description: 'Switch between light and dark mode.',
            inlineComponent: <ThemeSwitcher />
        },
        {
            icon: FaGear,
            label: 'Settings',
            description: 'General application preferences.',
            view: 'settings',
            hasSubview: true
        },
        {
            icon: FaArrowRotateLeft,
            label: 'Reset application',
            onClick: () => setIsResetOpen(true),
            separated: true
        },
        {
            icon: FaCircleInfo,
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
