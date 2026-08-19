/**
 * semantic-code-supervisor.ts
 *
 * Master Semantic Code Intelligence Supervisor.
 * Coordinates in-memory document parsing, symbol indexing, hover inspections,
 * definition resolutions, cross-file reference finding, and pre-edit/post-edit delta diagnostics.
 */
import type { LspDefinition, LspDiagnostic, LspHoverInfo, LspReferenceLocation, LspSymbolInformation } from "../../../core/contracts/lsp.contracts.js";
import { DeterministicLspEngine } from "../../../tooling/extensions/lsp/deterministic-lsp-engine.js";
import { BroccoliLspSubstrate } from "../../../sessions/extensions/lsp/broccoli-lsp-substrate.js";
export declare class SemanticCodeSupervisor {
    private readonly engine;
    private readonly substrate;
    constructor(engine?: DeterministicLspEngine, substrate?: BroccoliLspSubstrate);
    getEngine(): DeterministicLspEngine;
    getSubstrate(): BroccoliLspSubstrate;
    /**
     * Syncs file content into the in-memory LSP substrate.
     */
    touchFile(filePath: string, content?: string, cwd?: string): void;
    /**
     * Captures a pre-edit baseline for the given file to compute delta diagnostics.
     */
    snapshotPreEdit(filePath: string, cwd?: string): void;
    /**
     * Retrieves diagnostics for a file or workspace.
     */
    getDiagnostics(filePath?: string, deltaOnly?: boolean, cwd?: string): readonly LspDiagnostic[];
    /**
     * Gets hover card information at position (line, character).
     */
    getHover(filePath: string, line: number, character: number, cwd?: string): LspHoverInfo | null;
    /**
     * Resolves definition location for symbol at position.
     */
    getDefinition(filePath: string, line: number, character: number, cwd?: string): LspDefinition | null;
    /**
     * Finds all references and call sites for a symbol across workspace.
     */
    getReferences(symbolName: string): readonly LspReferenceLocation[];
    /**
     * Extracts document outline symbols.
     */
    getDocumentSymbols(filePath: string, cwd?: string): readonly LspSymbolInformation[];
    /**
     * Searches workspace symbols matching a query prefix.
     */
    searchWorkspaceSymbols(query: string): readonly LspSymbolInformation[];
}
