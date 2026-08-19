/**
 * secret-redaction-tool-suite.ts
 *
 * Model tool suite exposing secret redaction, query masking, and path safety inspection (Phase 95 / ADR-047).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { SecretRedactionSupervisor } from "../../../agents/extensions/redaction/secret-redaction-supervisor.js";
export declare class SecretRedactionToolSuite {
    private supervisor;
    constructor(supervisor: SecretRedactionSupervisor);
    getTools(): ToolDefinition[];
}
