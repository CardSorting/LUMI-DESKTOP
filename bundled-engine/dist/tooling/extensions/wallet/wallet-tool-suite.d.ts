/**
 * wallet-tool-suite.ts
 *
 * Model tool surface for Autonomous Agent Wallet & DeFi Subsystem (Phase 91/93 / ADR-123 / ADR-043):
 * 30 specialized model tools for multi-chain balances, transaction simulations, DEX swap quotes,
 * DeFi health factors, EIP-712 audits, cross-chain bridging, userOps, yield staking, safe staging,
 * DSL queries, swimlanes, dashboards, and reports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { WalletSupervisor } from "../../../agents/extensions/wallet/wallet-supervisor.js";
export declare class WalletToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: WalletSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
