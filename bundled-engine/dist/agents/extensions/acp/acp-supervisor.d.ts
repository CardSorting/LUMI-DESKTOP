/**
 * acp-supervisor.ts
 *
 * Supervisor orchestrator for the Agent Client Protocol (ACP) Subsystem (Phase 99 / ADR-129).
 * Governs editor sessions (VSCode, Cursor, JetBrains, Zed), multi-file changeset reviews,
 * diff approvals, command dispatch, and editor state synchronization.
 */
import type { AcpApprovalStatus, AcpClientCapabilities, AcpClientType, AcpDiffCard, AcpMultiFileChangeset, AcpServerConfig, AcpSession } from "../../../core/contracts/acp.contracts.js";
import { BroccoliAcpSubstrate } from "../../../sessions/extensions/acp/broccoli-acp-substrate.js";
import { DeterministicAcpEngine } from "../../../tooling/extensions/acp/deterministic-acp-engine.js";
export declare class AcpSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliAcpSubstrate, engine: DeterministicAcpEngine);
    isSkillEnabled(): boolean;
    getConfig(): AcpServerConfig;
    updateConfig(updates: Partial<AcpServerConfig>): AcpServerConfig;
    /**
     * Initializes or updates an active editor client session.
     */
    initializeSession(sessionId: string, clientType: AcpClientType, clientVersion: string, workspaceRoot: string, capabilities?: Partial<AcpClientCapabilities>): AcpSession;
    /**
     * Stages a multi-file changeset for review and diff rendering.
     */
    stageMultiFileChangeset(sessionId: string, title: string, rawFiles: readonly {
        filePath: string;
        originalContent?: string;
        modifiedContent: string;
        changeType?: "CREATE" | "MODIFY" | "DELETE";
    }[], description?: string): {
        success: boolean;
        changeset?: AcpMultiFileChangeset;
        diffCard?: AcpDiffCard;
        error?: string;
    };
    /**
     * Resolves a pending multi-file changeset approval.
     */
    resolveEditApproval(changesetId: string, decision: AcpApprovalStatus): {
        success: boolean;
        changeset?: AcpMultiFileChangeset;
        error?: string;
    };
    getChangeset(changesetId: string): AcpMultiFileChangeset | undefined;
    listChangesets(): readonly AcpMultiFileChangeset[];
    getSession(sessionId: string): AcpSession | undefined;
    listSessions(): readonly AcpSession[];
    updateEditorCoordinates(sessionId: string, activeDocument: string, line: number, character: number): boolean;
}
