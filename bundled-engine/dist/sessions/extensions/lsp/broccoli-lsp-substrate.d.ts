/**
 * broccoli-lsp-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for document versioning,
 * semantic AST symbol indexing, and delta diagnostic tracking.
 */
import type { LspDiagnostic, LspDocumentState, LspSymbolInformation, LspWorkspaceSnapshot } from "../../../core/contracts/lsp.contracts.js";
import { DeterministicLspEngine } from "../../../tooling/extensions/lsp/deterministic-lsp-engine.js";
export declare class BroccoliLspSubstrate {
    private readonly documents;
    private readonly baselineDiagnostics;
    private readonly engine;
    constructor(engine?: DeterministicLspEngine);
    openOrUpdateDocument(uri: string, content: string): LspDocumentState;
    getDocument(uri: string): LspDocumentState | undefined;
    getAllDocuments(): ReadonlyMap<string, string>;
    snapshotBaseline(uri: string): void;
    getDeltaDiagnostics(uri: string): readonly LspDiagnostic[];
    getDiagnostics(uri?: string): readonly LspDiagnostic[];
    searchWorkspaceSymbols(query: string): readonly LspSymbolInformation[];
    captureSnapshot(): LspWorkspaceSnapshot;
    restoreSnapshot(snapshot: LspWorkspaceSnapshot): void;
    clear(): void;
}
