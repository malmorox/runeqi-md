import { FaAngleLeft } from 'react-icons/fa6';
import { IoClose } from 'react-icons/io5';
import type { MenuView } from '@/types/sidebar';
import { viewTitles } from '@constants/sidebarData';

interface SidebarHeaderProps {
    currentView: MenuView;
    // Focuses the back button when it appears (the row that opened the view is gone by then)
    autoFocusBack: boolean;
    onBack: () => void;
    onClose: () => void;
}

const SidebarHeader = ({ currentView, autoFocusBack, onBack, onClose }: SidebarHeaderProps) => (
    <div className="panel-header">
        {currentView !== 'main' && (
            <button
                type="button"
                autoFocus={autoFocusBack}
                onClick={onBack}
                className="panel-icon-button panel-icon-button-muted"
                title="Back to menu"
                aria-label="Back to menu"
            >
                <FaAngleLeft size={20} aria-hidden />
            </button>
        )}
        <h2 className="panel-header-title">
            {viewTitles[currentView]}
        </h2>
        <button
            type="button"
            onClick={onClose}
            className="panel-icon-button panel-icon-button-muted"
            title="Close sidebar"
            aria-label="Close sidebar"
        >
            <IoClose size={25} aria-hidden />
        </button>
    </div>
);

export default SidebarHeader;
