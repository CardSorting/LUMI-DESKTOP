export interface SyntaxSymbol {
    kind: "import" | "export" | "class" | "function" | "interface" | "type";
    name: string;
    line: number;
}
/**
 * LanguageSyntaxParser.
 * Absorbed from packages/codemarie/src/services/tree-sitter/languageParser.ts (Pass 80 / ADR-012).
 *
 * Fast multi-language syntax tree symbol extractor.
 */
export declare class LanguageSyntaxParser {
    parseSymbols(codeContent: string): SyntaxSymbol[];
}
