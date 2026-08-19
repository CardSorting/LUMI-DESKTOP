/**
 * verification-evidence-tool-suite.ts
 *
 * Model tool surface for Verification Evidence, Quality Gates & Compliance Attestation (Phase 92 / ADR-044 / Target #73):
 * 30 specialized model tools for recording evidence, evaluating stop-gates, tracking modified files,
 * DSL search, swimlanes, dashboards, and HTML/Markdown/CSV exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { VerificationEvidenceSupervisor } from "../../../agents/extensions/evidence/verification-evidence-supervisor.js";
export declare class VerificationEvidenceToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: VerificationEvidenceSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
