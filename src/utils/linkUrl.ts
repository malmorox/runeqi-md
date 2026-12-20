const SCHEME_RE = /^[a-zA-Z][a-zA-Z\d+\-.]*:/;
const RELATIVE_PREFIX_RE = /^(?:\.{1,2}(?:\/|$)|\/|\?|#)/;
const FILE_EXT_RE = /\.(?:md|markdown|txt|html?|pdf|png|jpe?g|gif|svg|webp|json|ya?ml|xml|csv|zip)$/i;

/**
 * Normalizes a markdown preview link href:
 * - Preserves relative paths (./, ../, /, ?, #), protocol-relative URLs (//),
 *   and URLs that already have a URI scheme (http:, https:, mailto:, tel:, etc.).
 * - Prepends https:// only to bare domain-like links such as "example.com" or "example.com/docs".
 */
export function normalizePreviewHref(href: string): string {
    const trimmed = href.trim();
    if (!trimmed) return href;
    if (trimmed.startsWith("//") || RELATIVE_PREFIX_RE.test(trimmed) || SCHEME_RE.test(trimmed)) {
        return trimmed;
    }
    const firstSegment = trimmed.split(/[/?#]/, 1)[0];
    if (firstSegment.includes(".") && !FILE_EXT_RE.test(firstSegment)) {
        return "https://" + trimmed;
    }
    return trimmed;
}
