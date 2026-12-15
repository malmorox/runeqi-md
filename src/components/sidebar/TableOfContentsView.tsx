import type { CSSProperties } from 'react';
import type { DocumentHeading } from '@/types/markdown';
import { useEditor } from '@hooks/useEditor';
import { useMarkdown } from '@hooks/useMarkdown';
import { useSettings } from '@hooks/useSettings';
import { useViewMode } from '@hooks/useViewMode';
import { extractHeadings } from '@utils/documentHeadings';
import { findPreviewLineElement } from '@utils/scrollSync';

const HEADING_SELECTOR = 'h1, h2, h3, h4, h5, h6';

const TableOfContentsView = () => {
    const { markdown } = useMarkdown();
    const { editorInstance } = useEditor();
    const { viewMode } = useViewMode();
    const { settings } = useSettings();

    const headings = extractHeadings(markdown);
    const minLevel = Math.min(...headings.map((heading) => heading.level));

    const goToHeading = ({ line }: DocumentHeading) => {
        if (viewMode !== 'preview' && editorInstance) {
            editorInstance.setPosition({ lineNumber: line, column: 1 });
            editorInstance.revealLineNearTop(line);
        }

        // With sync scroll on, the editor already drags the preview along: scrolling it too would fight that
        if (viewMode === 'preview' || (viewMode === 'split' && !settings.workspace.syncScroll)) {
            const root = document.querySelector<HTMLElement>('.preview-scroll [data-markdown-root]');
            // The preview may lag the editor by a render, so the heading can be missing
            const target = root && findPreviewLineElement(root, line, HEADING_SELECTOR);
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }
    };

    return (
        <div className="sidebar-view toc-view">
            {headings.length === 0 ? (
                <p className="toc-empty">
                    This file has no headings yet.
                    <span className="toc-empty-hint">Lines that start with # will show up here.</span>
                </p>
            ) : (
                <nav aria-label="Table of contents">
                    <ul className="toc-list">
                        {headings.map((heading) => (
                            <li key={heading.line}>
                                <button
                                    type="button"
                                    className="toc-item"
                                    data-level={heading.level}
                                    data-untitled={heading.text === '' || undefined}
                                    style={{ '--toc-depth': heading.level - minLevel } as CSSProperties}
                                    title={heading.text || undefined}
                                    onClick={() => goToHeading(heading)}
                                >
                                    {heading.text || 'Untitled heading'}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </div>
    );
};

export default TableOfContentsView;
