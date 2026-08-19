/**
 * schema-sanitizer-tool-suite.ts
 *
 * Model tool surface for Deterministic JSON Schema Sanitizer,
 * Tool Parameter Rewriter & LLM Grammar Firewall Subsystem (Phase 139 / ADR-115 / Target #80):
 * 30 specialized model tools for sanitizing schemas, restoring arguments,
 * querying DSL, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { SchemaSanitizerSupervisor } from "../../../agents/extensions/schema_sanitizer/schema-sanitizer-supervisor.js";
export declare class SchemaSanitizerToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: SchemaSanitizerSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
