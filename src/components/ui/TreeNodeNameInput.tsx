import type { CSSProperties } from 'react';
import TreeNodeIcon from '@components/fileExplorer/TreeNodeIcon';
import type { FileSystemEntryType } from '@/types/file';
import { splitExtension } from '@utils/imagePaths';

const INPUT_LABELS: Record<FileSystemEntryType, string> = {
    file: 'File name',
    folder: 'Folder name',
    image: 'Image name',
};

interface TreeNodeNameInputProps {
    type: FileSystemEntryType;
    style: CSSProperties;
    isOpen?: boolean;
    defaultValue?: string;
    onConfirm: (name: string) => void;
    onCancel: () => void;
}

const TreeNodeNameInput = ({ type, style, isOpen = false, defaultValue = '', onConfirm, onCancel }: TreeNodeNameInputProps) => {
    // Images keep their extension: only the base name is editable
    const { base, ext } = type === 'image' ? splitExtension(defaultValue) : { base: defaultValue, ext: '' };

    const confirm = (value: string) => {
        if (!ext) {
            onConfirm(value);
            return;
        }
        const trimmed = value.trim();
        onConfirm(trimmed ? trimmed + ext : '');
    };

    return (
        <div style={style} className="tree-row-editor">
            <TreeNodeIcon type={type} isOpen={isOpen} />
            <input
                autoFocus
                defaultValue={base}
                aria-label={ext ? `Image name (extension ${ext} is kept)` : INPUT_LABELS[type]}
                onFocus={(e) => e.currentTarget.select()}
                className="tree-name-input"
                onBlur={(e) => confirm(e.currentTarget.value)}
                onKeyDown={(e) => {
                    e.stopPropagation();

                    if (e.key === 'Enter') {
                        e.preventDefault();
                        confirm(e.currentTarget.value);
                    }
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        onCancel();
                    }
                }}
            />
            {ext && (
                <span aria-hidden="true" className="tree-name-extension">
                    {ext}
                </span>
            )}
        </div>
    );
};

export default TreeNodeNameInput;
