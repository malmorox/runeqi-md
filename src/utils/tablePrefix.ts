import type { editor, IPosition } from 'monaco-editor';

// A table needs a blank line before it to end the preceding list item.
export function tablePrefix(model: Pick<editor.ITextModel, 'getLineContent'>, { lineNumber, column }: IPosition) {
    const before = model.getLineContent(lineNumber).slice(0, column - 1);
    if (before.trim()) return '\n\n';
    if (lineNumber > 1 && model.getLineContent(lineNumber - 1).trim()) return '\n';
    return '';
}
