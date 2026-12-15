import type { DocumentHeading } from '@/types/markdown';
import { FENCE, MATH_FENCE } from '@utils/markdownChunks';

const BLANK = /^\s*$/;
const ATX_HEADING = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/;
// The closing sequence only counts when a blank separates it from the text (`# C#` keeps its `#`)
const CLOSING_SEQUENCE = /(?:^|[ \t]+)#+[ \t]*$/;
const IMAGE = /!\[([^\]]*)\]\([^)]*\)/g;
const LINK = /\[([^\]]*)\]\([^)]*\)/g;
const HTML_TAG = /<\/?[a-zA-Z][^>]*>/g;
const STRONG_OR_STRIKE = /\*\*|__|~~/g;
// Single markers only when they wrap text, so `snake_case` or `2 * 3` stay intact
const EMPHASIS = /(^|[^\w*])([*_])(?!\s)(.+?)(?<!\s)\2(?![\w*])/g;

function cleanInline(text: string) {
    return text
        .replace(IMAGE, '$1')
        .replace(LINK, '$1')
        .replace(/`/g, '')
        .replace(HTML_TAG, '')
        .replace(STRONG_OR_STRIKE, '')
        .replace(EMPHASIS, '$1$3')
        .trim();
}

// ATX headings of the document in order, skipping the code and formula blocks the same way `splitMarkdownChunks` does
export function extractHeadings(markdown: string): DocumentHeading[] {
    const headings: DocumentHeading[] = [];
    const lines = markdown.split('\n');
    let fence: string | null = null;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].replace(/\r$/, '');

        if (fence) {
            const match = FENCE.exec(line) ?? MATH_FENCE.exec(line);
            const closes = match && match[1][0] === fence[0] && match[1].length >= fence.length && BLANK.test(line.slice(line.indexOf(match[1]) + match[1].length));
            if (closes) fence = null;
            continue;
        }

        const opening = FENCE.exec(line) ?? MATH_FENCE.exec(line);
        if (opening) {
            fence = opening[1];
            continue;
        }

        const heading = ATX_HEADING.exec(line);
        if (!heading) continue;

        const raw = (heading[2] ?? '').replace(CLOSING_SEQUENCE, '');
        headings.push({
            level: heading[1].length as DocumentHeading['level'],
            text: cleanInline(raw),
            line: i + 1,
        });
    }

    return headings;
}
