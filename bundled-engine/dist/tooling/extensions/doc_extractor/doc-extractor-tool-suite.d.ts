/**
 * doc-extractor-tool-suite.ts
 *
 * Model tool definitions exposing Structured Document Extractor,
 * Binary Extension Classifier, and Opaque Document Destruction Guard to agents
 * (Phase 116 / ADR-092 / Target #49).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { DocExtractorSupervisor } from "../../../agents/extensions/doc_extractor/doc-extractor-supervisor.js";
export declare class DocExtractorToolSuite {
    private readonly supervisor;
    constructor(supervisor: DocExtractorSupervisor);
    getTools(): ToolDefinition[];
}
