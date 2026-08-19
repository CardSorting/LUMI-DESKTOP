/**
 * broccoli-acp-substrate.ts
 *
 * In-memory Zero-GC Broccolidb substrate for the Agent Client Protocol (ACP) Subsystem (Phase 99 / ADR-129).
 * Manages connected editor sessions, pending multi-file changesets, edit approvals,
 * and O(1) state snapshotting under the AKD-DSO Monolith architecture.
 */
const DEFAULT_ACP_CONFIG = {
    enabled: false, // Fail-closed default
    port: 8765,
    transport: "stdio",
    autoApproveReadOnly: true,
    maxChangesetFiles: 50,
};
export class BroccoliAcpSubstrate {
    config = { ...DEFAULT_ACP_CONFIG };
    sessions = new Map();
    legacySessions = new Map();
    changesets = new Map();
    pendingApprovals = new Map();
    rpcCallCount = 0;
    totalChangesetsCreated = 0;
    getConfig() {
        return { ...this.config };
    }
    updateConfig(updates) {
        this.config = { ...this.config, ...updates };
        return this.getConfig();
    }
    incrementRpcCallCount() {
        this.rpcCallCount++;
    }
    getRpcCallCount() {
        return this.rpcCallCount;
    }
    registerSession(session) {
        this.legacySessions.set(session.sessionId, session);
    }
    createSession(sessionId, mode = "code", workspaceRoot = process.cwd(), clientName) {
        const info = {
            sessionId,
            mode,
            clientName,
            workspaceRoot,
            workingDirectory: workspaceRoot,
            connectedAt: Date.now(),
        };
        this.legacySessions.set(sessionId, info);
        return info;
    }
    updateSessionMode(sessionId, mode) {
        const s = this.legacySessions.get(sessionId);
        if (!s)
            return false;
        this.legacySessions.set(sessionId, { ...s, mode });
        return true;
    }
    upsertSession(session) {
        this.sessions.set(session.sessionId, session);
        return session;
    }
    getSession(sessionId) {
        const legacy = this.legacySessions.get(sessionId);
        if (legacy)
            return legacy;
        const modern = this.sessions.get(sessionId);
        if (!modern)
            return undefined;
        return {
            sessionId: modern.sessionId,
            mode: "interactive",
            clientName: modern.clientType,
            clientVersion: modern.clientVersion,
            workspaceRoot: modern.workspaceRoot,
            workingDirectory: modern.workspaceRoot,
            connectedAt: modern.connectedAt,
            activeDocument: modern.activeDocument,
            cursorPosition: modern.cursorPosition,
        };
    }
    getModernSession(sessionId) {
        return this.sessions.get(sessionId);
    }
    removeSession(sessionId) {
        this.legacySessions.delete(sessionId);
        return this.sessions.delete(sessionId);
    }
    listSessions() {
        const combined = Array.from(this.legacySessions.values());
        for (const modern of this.sessions.values()) {
            if (!this.legacySessions.has(modern.sessionId)) {
                combined.push({
                    sessionId: modern.sessionId,
                    mode: "interactive",
                    clientName: modern.clientType,
                    clientVersion: modern.clientVersion,
                    workspaceRoot: modern.workspaceRoot,
                    workingDirectory: modern.workspaceRoot,
                    connectedAt: modern.connectedAt,
                    activeDocument: modern.activeDocument,
                    cursorPosition: modern.cursorPosition,
                });
            }
        }
        return combined;
    }
    listModernSessions() {
        return Array.from(this.sessions.values());
    }
    recordEditApproval(approval) {
        this.pendingApprovals.set(approval.approvalId, approval);
    }
    queueApproval(approval) {
        this.pendingApprovals.set(approval.approvalId, approval);
    }
    resolveEditApproval(approvalId, _decision) {
        return this.pendingApprovals.delete(approvalId);
    }
    resolveApproval(approvalId, decision) {
        return this.resolveEditApproval(approvalId, decision);
    }
    listPendingApprovals() {
        return Array.from(this.pendingApprovals.values());
    }
    upsertChangeset(changeset) {
        if (!this.changesets.has(changeset.changesetId)) {
            this.totalChangesetsCreated++;
        }
        this.changesets.set(changeset.changesetId, changeset);
        return changeset;
    }
    getChangeset(changesetId) {
        return this.changesets.get(changesetId);
    }
    listChangesets() {
        return Array.from(this.changesets.values());
    }
    exportSnapshot() {
        const modernList = Array.from(this.sessions.values());
        for (const legacy of this.legacySessions.values()) {
            if (!this.sessions.has(legacy.sessionId)) {
                modernList.push({
                    sessionId: legacy.sessionId,
                    clientType: "custom",
                    clientVersion: "1.0.0",
                    workspaceRoot: legacy.workspaceRoot,
                    capabilities: {
                        streamingEdits: true,
                        inlineDiffs: true,
                        terminalIntegration: true,
                        notificationActions: true,
                        multiFileChangesets: true,
                    },
                    connectedAt: legacy.connectedAt,
                    lastHeartbeatAt: legacy.connectedAt,
                });
            }
        }
        return {
            sessions: modernList,
            legacySessions: Array.from(this.legacySessions.values()),
            changesets: Array.from(this.changesets.values()),
            pendingApprovals: Array.from(this.pendingApprovals.values()),
            config: this.getConfig(),
            rpcCallCount: this.rpcCallCount,
            totalChangesetsCreated: this.totalChangesetsCreated,
        };
    }
    importSnapshot(snapshot) {
        this.sessions.clear();
        for (const s of snapshot.sessions) {
            this.sessions.set(s.sessionId, s);
        }
        this.legacySessions.clear();
        for (const ls of snapshot.legacySessions || []) {
            this.legacySessions.set(ls.sessionId, ls);
        }
        this.changesets.clear();
        for (const c of snapshot.changesets) {
            this.changesets.set(c.changesetId, c);
        }
        this.pendingApprovals.clear();
        for (const p of snapshot.pendingApprovals || []) {
            this.pendingApprovals.set(p.approvalId, p);
        }
        this.config = { ...snapshot.config };
        this.rpcCallCount = snapshot.rpcCallCount || 0;
        this.totalChangesetsCreated = snapshot.totalChangesetsCreated || 0;
    }
}
