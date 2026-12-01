import { useRef } from 'react';
import {
    HiOutlineArrowUpTray,
    HiOutlineDocumentPlus,
    HiOutlineFolderPlus,
    HiOutlinePencilSquare,
    HiOutlineTrash,
    HiOutlineXMark
} from 'react-icons/hi2';
import { ACCEPTED_IMAGE_TYPES } from '@constants/fileSystem';

interface FileExplorerToolbarProps {
    isBusy: boolean;
    canRename: boolean;
    // What the delete button does for the selection (null: nothing to delete)
    deleteLabel: string | null;
    hasSelection: boolean;
    showUploadImages: boolean;
    onCreateFile: () => void;
    onCreateFolder: () => void;
    onUploadImages: (files: FileList | null) => void;
    onRename: () => void;
    onDelete: () => void;
    onClose: () => void;
}

const FileExplorerToolbar = ({
    isBusy,
    canRename,
    deleteLabel,
    hasSelection,
    showUploadImages,
    onCreateFile,
    onCreateFolder,
    onUploadImages,
    onRename,
    onDelete,
    onClose
}: FileExplorerToolbarProps) => {
    const imageInputRef = useRef<HTMLInputElement>(null);

    return (
        <div className="panel-header">
            <div role="group" aria-label="File actions" className="file-explorer-actions">
                <button
                    type="button"
                    onClick={onCreateFile}
                    disabled={isBusy}
                    className="panel-icon-button"
                    title="New file"
                    aria-label="New file"
                >
                    <HiOutlineDocumentPlus size={18} aria-hidden />
                </button>
                <button
                    type="button"
                    onClick={onCreateFolder}
                    disabled={isBusy}
                    className="panel-icon-button"
                    title="New folder"
                    aria-label="New folder"
                >
                    <HiOutlineFolderPlus size={18} aria-hidden />
                </button>
                {showUploadImages && (
                    <button
                        type="button"
                        onClick={() => imageInputRef.current?.click()}
                        disabled={isBusy}
                        className="panel-icon-button"
                        title="Upload images"
                        aria-label="Upload images"
                    >
                        <HiOutlineArrowUpTray size={18} aria-hidden />
                    </button>
                )}
                <input
                    ref={imageInputRef}
                    type="file"
                    accept={ACCEPTED_IMAGE_TYPES}
                    multiple
                    hidden
                    onChange={(e) => {
                        onUploadImages(e.currentTarget.files);
                        // Allows picking the same file again
                        e.currentTarget.value = '';
                    }}
                />
                <button
                    type="button"
                    onClick={onRename}
                    disabled={isBusy || !canRename}
                    className="panel-icon-button"
                    title="Rename selected"
                    aria-label="Rename selected"
                >
                    <HiOutlinePencilSquare size={18} aria-hidden />
                </button>
                <button
                    type="button"
                    onClick={onDelete}
                    disabled={isBusy || !hasSelection || !deleteLabel}
                    className="panel-icon-button"
                    title={deleteLabel ?? 'Delete selected'}
                    aria-label={deleteLabel ?? 'Delete selected'}
                >
                    <HiOutlineTrash size={18} aria-hidden />
                </button>
            </div>
            <span className="panel-header-spacer" />
            <button
                type="button"
                onClick={onClose}
                className="panel-icon-button panel-icon-button-muted"
                title="Close explorer"
                aria-label="Close explorer"
            >
                <HiOutlineXMark size={20} aria-hidden />
            </button>
        </div>
    );
};

export default FileExplorerToolbar;
