/**
 * fuzzy-matcher-tool-suite.ts
 *
 * Model tool suite exposing 9-strategy fuzzy search & replace, dry-run diff preview,
 * edit idempotency verification, and strategy configuration (Phase 103 / ADR-057).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { FuzzyMatcherSupervisor } from "../../../agents/extensions/fuzzy/fuzzy-matcher-supervisor.js";
export declare class FuzzyMatcherToolSuite {
    private supervisor;
    constructor(supervisor: FuzzyMatcherSupervisor);
    getTools(): ToolDefinition[];
}
