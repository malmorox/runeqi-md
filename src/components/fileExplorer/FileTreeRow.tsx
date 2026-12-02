import type { NodeRendererProps } from 'react-arborist';
import TreeNodeIcon from '@components/fileExplorer/TreeNodeIcon';
import type { TreeNode } from '@/types/file';

type FileTreeRowProps = Pick<NodeRendererProps<TreeNode>, 'node' | 'style' | 'dragHandle'> & {
    isSelected: boolean;
};

const FileTreeRow = ({ node, style, dragHandle, isSelected }: FileTreeRowProps) => {
    const isFolder = node.data.type === 'folder';

    return (
        <div
            style={style}
            ref={dragHandle}
            onClick={() => {
                if (isFolder) node.toggle();
            }}
            title={node.data.name}
            data-selected={isSelected || undefined}
            data-drop-target={node.willReceiveDrop || undefined}
            className="tree-row"
        >
            <TreeNodeIcon type={node.data.type} id={node.data.id} isOpen={node.isOpen} />
            {/* Long names end in "…" (the full name shows on hover) */}
            <span className="tree-row-name">{node.data.name}</span>
        </div>
    );
};

export default FileTreeRow;
