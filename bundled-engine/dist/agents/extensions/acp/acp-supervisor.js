/**
 * acp-supervisor.ts
 *
 * Supervisor orchestrator for the Agent Client Protocol (ACP) Subsystem (Phase 99 / ADR-129).
 * Governs editor sessions (VSCode, Cursor, JetBrains, Zed), multi-file changeset reviews,
 * diff approvals, command dispatch, and editor state synchronization.
 */
import { BroccoliAcpSubstrate } from "../../../sessions/extensions/acp/broccoli-acp-substrate.js";
import { DeterministicAcpEngine } from "../../../tooling/extensions/acp/deterministic-acp-engine.js";
export class AcpSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    isSkillEnabled() {
        return this.substrate.getConfig().enabled;
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    updateConfig(updates) {
        return this.substrate.updateConfig(updates);
    }
    /**
     * Initializes or updates an active editor client session.
     */
    initializeSession(sessionId, clientType, clientVersion, workspaceRoot, capabilities = {}) {
        const fullCapabilities = {
            streamingEdits: capabilities.streamingEdits ?? true,
            inlineDiffs: capabilities.inlineDiffs ?? true,
            terminalIntegration: capabilities.terminalIntegration ?? true,
            notificationActions: capabilities.notificationActions ?? true,
            multiFileChangesets: capabilities.multiFileChangesets ?? true,
        };
        const session = {
            sessionId,
            clientType,
            clientVersion,
            workspaceRoot,
            capabilities: fullCapabilities,
            connectedAt: Date.now(),
            lastHeartbeatAt: Date.now(),
        };
        if (this.isSkillEnabled()) {
            this.substrate.upsertSession(session);
        }
        return session;
    }
    /**
     * Stages a multi-file changeset for review and diff rendering.
     */
    stageMultiFileChangeset(sessionId, title, rawFiles, description) {
        if (!this.isSkillEnabled()) {
            return { success: false, error: "ACP skill is disabled by policy." };
        }
        const changesetId = `cs_${Date.now()}`;
        let totalAdditions = 0;
        let totalDeletions = 0;
        const files = rawFiles.map((f) => {
            const diff = this.engine.formatUnifiedDiff(f.originalContent, f.modifiedContent, f.filePath);
            totalAdditions += diff.additions;
            totalDeletions += diff.deletions;
            return {
                filePath: f.filePath,
                changeType: f.changeType || "MODIFY",
                originalContent: f.originalContent,
                modifiedContent: f.modifiedContent,
                additionsCount: diff.additions,
                deletionsCount: diff.deletions,
            };
        });
        const changeset = {
            changesetId,
            sessionId,
            title,
            description,
            files,
            totalAdditions,
            totalDeletions,
            status: "PENDING",
            createdAt: Date.now(),
        };
        this.substrate.upsertChangeset(changeset);
        const diffCard = this.engine.compileDiffCard(changeset);
        return {
            success: true,
            changeset,
            diffCard,
        };
    }
    /**
     * Resolves a pending multi-file changeset approval.
     */
    resolveEditApproval(changesetId, decision) {
        if (!this.isSkillEnabled()) {
            return { success: false, error: "ACP skill is disabled." };
        }
        const existing = this.substrate.getChangeset(changesetId);
        if (!existing) {
            return { success: false, error: `Changeset '${changesetId}' not found.` };
        }
        const updated = {
            ...existing,
            status: decision,
            resolvedAt: Date.now(),
        };
        this.substrate.upsertChangeset(updated);
        return { success: true, changeset: updated };
    }
    getChangeset(changesetId) {
        return this.substrate.getChangeset(changesetId);
    }
    listChangesets() {
        return this.substrate.listChangesets();
    }
    getSession(sessionId) {
        return this.substrate.getModernSession(sessionId);
    }
    listSessions() {
        return this.substrate.listModernSessions();
    }
    updateEditorCoordinates(sessionId, activeDocument, line, character) {
        const session = this.substrate.getModernSession(sessionId);
        if (!session)
            return false;
        const updated = {
            ...session,
            activeDocument,
            cursorPosition: { line, character },
            lastHeartbeatAt: Date.now(),
        };
        this.substrate.upsertSession(updated);
        return true;
    }
}
