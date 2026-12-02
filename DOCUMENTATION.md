# RuneQi MD — Technical Documentation

RuneQi MD is a browser-based Markdown editor built with React, TypeScript and Vite. It combines a live-updating editor and preview, a persistent file explorer, and a settings system, all running fully client-side.

Live at: [runeqimd.dev](https://runeqimd.dev)

> This document is meant to grow with the project. If you add a feature, extend a section here rather than leaving it undocumented - see [Contributing to this document](#contributing-to-this-document) at the bottom.

## Table of contents

- [Overview](#overview)
- [Tech stack](#tech-stack)
- [Core features](#core-features)
  - [Editor & toolbar](#editor--toolbar)
  - [Live preview](#live-preview)
  - [Split workspace & scroll sync](#split-workspace--scroll-sync)
  - [File explorer](#file-explorer)
  - [Markdown cheatsheet](#markdown-cheatsheet)
  - [Settings](#settings)
  - [Theming](#theming)
  - [Alerts](#alerts)
- [Data persistence](#data-persistence)
- [Platform support](#platform-support)
- [Deployment](#deployment)
- [Contributing to this document](#contributing-to-this-document)

## Overview

RuneQi MD is a desktop-first, single-page Markdown editor. There is no backend — everything (file storage, settings, editor state) lives in the browser via IndexedDB, so a user's documents persist across sessions on the same device without an account or server.

The app is organized around two layouts (`DesktopLayout`, `MobileLayout`), switched at runtime by viewport/user-agent detection. Mobile currently shows a "desktop only" notice rather than a functional editor.

## Tech stack

| Layer | Choice |
|---|---|
| UI framework | React + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Code editor | Monaco Editor (`@monaco-editor/react`) |
| Markdown rendering | `react-markdown` + `remark-gfm`, `remark-breaks`, `rehype-raw` |
| Syntax highlighting | `react-syntax-highlighter` (Prism themes) |
| Diagrams | `mermaid` (loaded on demand) |
| Math formulas | `remark-math` + KaTeX (loaded on demand) |
| File tree UI | `react-arborist` |
| Local persistence | Dexie (IndexedDB wrapper) |
| Resizable panels | `react-resizable-panels` |
| Icons | `react-icons` |

## Core features

### Editor & toolbar

The editor is powered by Monaco, configured for Markdown syntax highlighting. The toolbar exposes formatting actions as buttons and dropdowns:

- Headings (H1–H6)
- Bold, italic, strikethrough
- Inline code, code blocks (with language selector)
- Blockquotes
- Links and images (via input dropdowns)
- Unordered, ordered, and task lists — with "smart continuation": pressing Enter inside a list automatically continues it (adding the next bullet, incrementing numbering, or repeating a checkbox), and pressing Enter on an empty list item exits the list instead of adding another one
- Tables (via a rows × columns selector)
- Emoji picker
- Undo / redo

#### Keyboard shortcuts

Every toolbar button has a Ctrl+Shift keyboard shortcut that works while the editor has focus (Cmd+Shift on macOS) and does the same as clicking the button:

| Action | Shortcut | | Action | Shortcut |
|---|---|---|---|---|
| Heading | Ctrl+Shift+H | | Link | Ctrl+Shift+L |
| Bold | Ctrl+Shift+B | | Unordered list | Ctrl+Shift+U |
| Italic | Ctrl+Shift+I | | Ordered list | Ctrl+Shift+O |
| Strikethrough | Ctrl+Shift+S | | Task list | Ctrl+Shift+X |
| Blockquote | Ctrl+Shift+Q | | Code block | Ctrl+Shift+C |
| Inline code | Ctrl+Shift+K | | Table | Ctrl+Shift+T |
| | | | Image | Ctrl+Shift+M |
| | | | Emoji | Ctrl+Shift+E |

- Bold, italic, strikethrough and inline code wrap the selected text; with nothing selected they insert a placeholder that is already selected, ready to type over. Links and images left without a text use the selected text the same way.
- The shortcuts of buttons with a dropdown open it with its first field focused. Enter submits the link and image forms, and Escape closes the dropdown and goes back to the editor.
- While the editor has focus, Ctrl+Shift+K and Ctrl+Shift+L replace Monaco's "delete line" and "select all occurrences", and Ctrl+Shift+C / Ctrl+Shift+I replace the browser's DevTools shortcuts (F12 still opens DevTools).
- Chrome and Edge keep Ctrl+Shift+T for reopening a closed tab, so the table shortcut doesn't reach the page there.

The toolbar tooltips and the *Keyboard Shortcuts* view of the sidebar list them too. The bindings live in `src/constants/shortcuts.ts` (one per toolbar button) and are registered as Monaco actions by `useEditorShortcuts`, so they also appear in the editor's command palette (F1).

### Live preview

Markdown is rendered via `react-markdown` with a custom component map per HTML element (headings, tables, code blocks, task-list checkboxes, etc.), themed for both light and dark mode. Code blocks get syntax highlighting through Prism.

#### Diagrams

Code blocks marked as `mermaid` are drawn as diagrams with [Mermaid](https://mermaid.js.org/), the same syntax GitHub, GitLab and Obsidian render, so exported files keep their diagrams there. It covers the UML diagrams most used in documentation (class, sequence, state, entity-relationship, activity as a flowchart) and others such as Gantt charts, mind maps and C4.

````markdown
```mermaid
classDiagram
    Folder "1" o-- "*" File : contains
```
````

- Everything is drawn in the browser, so it works offline and the diagram's text never leaves the device. Mermaid is only downloaded the first time a document shows a diagram, so it doesn't slow down opening the editor.
- Diagrams follow the app's theme (Mermaid's `default` and `dark` themes) and use `securityLevel: 'strict'`: labels can't carry HTML or click handlers.
- While a diagram is being edited the preview keeps its last valid drawing. If the code stays invalid for a moment, Mermaid's error shows under it; a diagram that was never valid shows its code instead.
- Drawings are cached by code and theme (`src/utils/mermaid.ts`), so switching the theme back or showing the preview again doesn't draw them again.

#### Math formulas

LaTeX formulas are drawn with [KaTeX](https://katex.org/), with the same syntax GitHub, GitLab and Obsidian use: `$...$` inside the text, and `$$ ... $$` or a ```` ```math ```` block for a formula on its own lines.

```markdown
The area of a circle is $A = \pi r^2$.

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$
```

- `remark-math` parses the formulas and `MathFormula` draws them. KaTeX, its stylesheet and its fonts are only downloaded the first time a document shows a formula; once loaded, formulas are drawn while rendering, so editing one never goes through a loading state.
- Invalid TeX shows as its source in red, with KaTeX's error as tooltip. `trust` stays off, so `\href`, `\url` and the `\html...` commands can't add links or HTML.
- Formulas follow the text color of the theme, and KaTeX also outputs MathML for screen readers.
- *Render math formulas* in the Preview settings turns them off, for documents that use `$` for prices (`\$` also writes a literal dollar with them on). With it off, ```` ```math ```` blocks show as code.

### Split workspace & scroll sync

The workspace can show the editor only, the preview only, or both side by side (resizable via a drag handle). When both panels are visible, scroll position can optionally sync between them.

### File explorer

A collapsible panel (opened from the toolbar) showing a file/folder tree:

- Folders exist at the root level only — no nested folders by design, keeping the tree flat and simple.
- Files can be created inside a selected folder, or at the root.
- Creating a file or folder opens an inline text input in the tree to name it.
- Folders expand/collapse by clicking anywhere on their row.
- Clicking a file opens it in the editor; each open file keeps its own independent undo/redo history.
- The selected node has a gray background, a blue bar on its left edge and medium weight. It's the last one clicked, or the open file when there's no such selection.
- Every row has an icon for its type: folder (open or closed), Markdown file, image, and the Images and Trash system folders. Folders also have a chevron.

All file/folder data is persisted locally (see [Data persistence](#data-persistence)).

### Markdown cheatsheet

The first item of the sidebar menu is a minimalist reference of the Markdown syntax the preview draws, grouped by kind: headings, styling, lists, links, blocks (quotes, code and Mermaid blocks, tables, rules, footnotes), math and HTML (highlight, subscript and superscript, keyboard keys, collapsible sections, comments).

- Each section is a bold title over a dashed line. Each example is written as it looks in the editor: the Markdown markers are grey and the text shows its effect (bold, struck, underlined, monospace...). The lines are drawn by hand with the sidebar's colors rather than through the preview components, which carry the preview's sizes, margins and scroll sync.
- The lines are plain, selectable text: nothing is inserted into the editor. The only action is a small **Copy** icon that puts the entry's syntax on the clipboard. It appears on hover or keyboard focus, and is always visible on touch screens.
- Lines that need a preview setting that's off (tables and task lists, math formulas, embedded HTML) are dimmed, and a one-line hint under the section title names the setting to turn on.

The entries live in `src/constants/cheatsheet.tsx`. Only add syntax the preview really draws (`==mark==`, `~sub~`/`^sup^`, sized images and `:emoji:` shortcodes aren't), and check it there in both themes.

### Settings

Available from the sidebar menu, settings are grouped by area — workspace layout, editor appearance, and preview/Markdown parsing behavior — and only show the groups relevant to the current view mode. All settings can be reset to defaults at any time. The specific options are self-explanatory in the UI and are expected to grow.

### Theming

A light/dark toggle switches both the Monaco editor theme and the preview's color scheme in sync. The chosen theme is remembered in the browser, separately from the settings, so resetting them doesn't change it.

### Alerts

Short notifications in the bottom-right corner tell the user how an action went, without blocking the editor:

- **Success** — Markdown files imported, a file exported, images uploaded from the explorer, Trash emptied, settings reset.
- **Warning** — an import where only some of the files made it in, listing why the rest were rejected.
- **Error** — rejected files (not Markdown, unsupported image, too big) and failures of the browser's storage, such as changes that couldn't be saved or running out of space.
- **Info** — important notices, like an item moved to Trash, with an **Undo** button that puts it back where it was.

Any component can raise one with the `useAlerts` hook (`alerts.success({ title, message })`, `alerts.error(...)`...).

See [documentation/alerts.md](documentation/alerts.md) for how they behave, the API, every alert in the app and how the system is built.

## Data persistence

RuneQi MD stores everything locally in the browser via **IndexedDB**, wrapped with **Dexie** for a simpler query API and React integration (`dexie-react-hooks`). There is currently no cloud sync or account system — data lives on the device/browser it was created in.

This means: clearing browser storage, using a different browser, or going incognito will not show previously created files.

## Platform support

RuneQi currently targets **desktop browsers only**. On small viewports or mobile user agents, the app shows a static "desktop only" screen instead of the editor. This is a deliberate scope decision, not a technical limitation of the underlying architecture — the file system and editor logic don't inherently depend on desktop-only APIs.

## Deployment

- Hosted at [runeqimd.dev](https://runeqimd.dev) via Vercel
- DNS, SSL, and basic SEO (sitemap, Google Search Console) configured

## Contributing to this document

This file is meant to stay current as the project evolves. When you ship a feature, fix, or architectural change worth knowing about at a glance:

- Add or update the relevant section above rather than creating a separate doc, unless the topic is large enough to deserve its own file. Those files live in the [`documentation/`](documentation/) folder and are linked from their section here (e.g. [Alerts](documentation/alerts.md)).
- Keep the tone at "what does this do and why would I use/extend it," not implementation detail — that belongs in code comments or inline docs, not here.
- If you're unsure whether something belongs here, err on the side of adding a short note — it's easier to trim later than to reconstruct context after the fact.
