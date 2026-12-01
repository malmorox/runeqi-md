import {
    HiChevronRight,
    HiOutlineDocumentText,
    HiOutlineFolder,
    HiOutlineFolderOpen,
    HiOutlinePhoto,
    HiOutlineTrash
} from 'react-icons/hi2';
import type { IconType } from 'react-icons';
import type { FileSystemEntryType } from '@/types/file';
import { IMAGES_ID, TRASH_ID } from '@constants/fileSystem';

interface TreeNodeIconProps {
    type: FileSystemEntryType;
    // Only needed to tell the system folders apart
    id?: string;
    isOpen?: boolean;
}

const renderTypeIcon = (Icon: IconType) => <Icon size={16} aria-hidden className="tree-row-icon" />;

const typeIcon = ({ type, id, isOpen }: TreeNodeIconProps): IconType => {
    if (id === TRASH_ID) return HiOutlineTrash;
    if (id === IMAGES_ID || type === 'image') return HiOutlinePhoto;
    if (type === 'folder') return isOpen ? HiOutlineFolderOpen : HiOutlineFolder;
    return HiOutlineDocumentText;
};

// Start of a tree row: the folder's chevron (or its gap) and the icon of the type
const TreeNodeIcon = ({ type, id, isOpen = false }: TreeNodeIconProps) => (
    <>
        {type === 'folder' ? (
            <HiChevronRight size={14} aria-hidden data-open={isOpen || undefined} className="tree-row-chevron" />
        ) : (
            <span aria-hidden className="tree-row-spacer" />
        )}
        {renderTypeIcon(typeIcon({ type, id, isOpen }))}
    </>
);

export default TreeNodeIcon;
