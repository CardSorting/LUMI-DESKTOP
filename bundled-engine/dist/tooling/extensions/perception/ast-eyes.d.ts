import { Eyes } from "../../base/eyes.js";
import { BroccoliLspProtocolBridge } from "./broccolidb-lsp-bridge.js";
export interface SymbolSearchResult {
    path: string;
    line: number;
    symbol: string;
    kind: "class" | "interface" | "function" | "type" | "enum" | "const" | "var" | "let" | "export" | "unknown";
    snippet: string;
}
/**
 * Specialized AST Symbol Perception Eyes Subclass.
 * Absorbed from packages/codemarie via Non-Destructive Extension Pattern (Pass 7 / ADR-012).
 */
export declare class AstPerceptionEyes extends Eyes {
    readonly lspBridge: BroccoliLspProtocolBridge;
    constructor(workspaceRoot?: string);
    /**
     * Fast structural AST symbol indexing without heavy LSP daemon overhead.
     */
    searchSymbols(dirPath: string, query: string): Promise<SymbolSearchResult[]>;
}
