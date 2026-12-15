// Trozo del documento que el preview renderiza (y memoiza) por separado
export type MarkdownChunk = {
    // Estable mientras el texto del trozo no cambie: React reutiliza los trozos que no se han editado
    key: string;
    // Línea (1-based) del documento donde empieza el trozo
    line: number;
    source: string;
};

// Encabezado ATX del documento (`#` a `######`)
export type DocumentHeading = {
    level: 1 | 2 | 3 | 4 | 5 | 6;
    text: string;
    // Línea (1-based) del documento, la misma numeración que Monaco
    line: number;
};
