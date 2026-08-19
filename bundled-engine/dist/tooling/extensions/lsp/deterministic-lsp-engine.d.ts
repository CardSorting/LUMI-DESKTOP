/**
 * deterministic-lsp-engine.ts
 *
 * In-memory zero-GC structural AST code perception and semantic analysis engine.
 * Provides symbol extraction, hover card inspection, definition resolution,
 * reference finding, and syntax diagnostics without requiring heavy external daemon processes.
 */
import type { LspDefinition, LspDiagnostic, LspHoverInfo, LspPosition, LspReferenceLocation, LspSymbolInformation } from "../../../core/contracts/lsp.contracts.js";
export declare class DeterministicLspEngine {
    /**
     * Extracts top-level and member AST symbols from TypeScript/JavaScript source code.
     */
    extractSymbols(sourceCode: string, uri: string): LspSymbolInformation[];
    /**
     * Generates hover card info for a symbol at a specific position.
     */
    getHoverInfo(sourceCode: string, uri: string, position: LspPosition): LspHoverInfo | null;
    /**
     * Resolves the definition location for a symbol at a given position.
     */
    resolveDefinition(workspaceFiles: ReadonlyMap<string, string>, currentUri: string, position: LspPosition): LspDefinition | null;
    /**
     * Finds all references and call sites for a symbol across workspace files.
     */
    findReferences(workspaceFiles: ReadonlyMap<string, string>, symbolName: string): LspReferenceLocation[];
    /**
     * Performs in-memory syntax and structural integrity diagnostic inspection.
     */
    inspectDiagnostics(sourceCode: string): LspDiagnostic[];
    private createRange;
    private getWordAtPosition;
    private escapeRegex;
}
