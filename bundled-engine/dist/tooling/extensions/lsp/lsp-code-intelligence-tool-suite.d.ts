/**
 * lsp-code-intelligence-tool-suite.ts
 *
 * Model tool suite exposing semantic AST code intelligence and diagnostics:
 * - `lsp_diagnostics`: Fetches syntax, lint, and type diagnostics (with delta filtering).
 * - `lsp_hover`: Fetches type signature and declaration info at cursor.
 * - `lsp_definition`: Resolves declaration location for a symbol.
 * - `lsp_references`: Finds all references and call sites for a symbol.
 * - `lsp_document_symbols`: Extracts document outline of symbols.
 * - `lsp_workspace_symbols`: Searches symbols across workspace.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { SemanticCodeSupervisor } from "../../../agents/extensions/lsp/semantic-code-supervisor.js";
export declare class LspCodeIntelligenceToolSuite {
    private readonly supervisor;
    constructor(supervisor: SemanticCodeSupervisor);
    getTools(): ToolDefinition[];
}
