/**
 * spill-vault-tool-suite.ts
 *
 * Model tool definitions exposing Spill-Safe File Vault and Turn Budget Governor to agents
 * (Phase 117 / ADR-093 / Target #50).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { SpillVaultSupervisor } from "../../../agents/extensions/spill_vault/spill-vault-supervisor.js";
export declare class SpillVaultToolSuite {
    private readonly supervisor;
    constructor(supervisor: SpillVaultSupervisor);
    getTools(): ToolDefinition[];
}
