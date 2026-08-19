/**
 * broccoli-arbiter-substrate.ts
 *
 * In-memory zero-GC Broccolidb storage layer for pending approval queues,
 * write-staged artifacts (memory & skills), and security audit ledgers.
 */
export class BroccoliArbiterSubstrate {
    pendingRequests = new Map();
    hashIndex = new Map(); // commandHash -> requestId
    stagedWrites = new Map();
    auditLedger = [];
    isEstopped = false;
    totalEvaluated = 0;
    totalApproved = 0;
    totalDenied = 0;
    totalEstopped = 0;
    addPendingRequest(request) {
        this.pendingRequests.set(request.id, request);
        this.hashIndex.set(request.commandHash, request.id);
        this.totalEvaluated++;
    }
    getPendingRequest(idOrHash) {
        const id = this.hashIndex.get(idOrHash) || idOrHash;
        return this.pendingRequests.get(id);
    }
    resolveRequest(idOrHash, verdict, resolvedBy = "user") {
        const id = this.hashIndex.get(idOrHash) || idOrHash;
        const req = this.pendingRequests.get(id);
        if (!req)
            return undefined;
        const updated = {
            ...req,
            status: "resolved",
            resolvedVerdict: verdict,
            resolvedBy,
        };
        this.pendingRequests.delete(id);
        this.hashIndex.delete(req.commandHash);
        if (verdict === "approved" || verdict === "session_allowed" || verdict === "always_allowed" || verdict === "auto_approved") {
            this.totalApproved++;
        }
        else if (verdict === "estopped") {
            this.totalEstopped++;
        }
        else {
            this.totalDenied++;
        }
        return updated;
    }
    listPending() {
        return Array.from(this.pendingRequests.values());
    }
    addStagedWrite(artifact) {
        this.stagedWrites.set(artifact.id, artifact);
    }
    getStagedWrite(id) {
        return this.stagedWrites.get(id);
    }
    commitStagedWrite(id) {
        const artifact = this.stagedWrites.get(id);
        if (!artifact)
            return undefined;
        const updated = { ...artifact, status: "committed" };
        this.stagedWrites.delete(id);
        return updated;
    }
    rejectStagedWrite(id) {
        const artifact = this.stagedWrites.get(id);
        if (!artifact)
            return undefined;
        const updated = { ...artifact, status: "rejected" };
        this.stagedWrites.delete(id);
        return updated;
    }
    listStagedWrites(subsystem) {
        const all = Array.from(this.stagedWrites.values());
        if (!subsystem)
            return all;
        return all.filter((s) => s.subsystem === subsystem);
    }
    recordAudit(entry) {
        this.auditLedger.push(entry);
        if (this.auditLedger.length > 1000) {
            this.auditLedger.shift();
        }
    }
    getAuditLedger() {
        return this.auditLedger;
    }
    setEstop(estopped) {
        this.isEstopped = estopped;
        if (estopped) {
            this.totalEstopped++;
        }
    }
    getIsEstopped() {
        return this.isEstopped;
    }
    captureSnapshot(sessionAllowlistHashes = []) {
        return {
            pendingRequests: this.listPending(),
            sessionAllowlistHashes: [...sessionAllowlistHashes],
            stagedWrites: Array.from(this.stagedWrites.values()),
            isEstopped: this.isEstopped,
            totalEvaluated: this.totalEvaluated,
            totalApproved: this.totalApproved,
            totalDenied: this.totalDenied,
            totalEstopped: this.totalEstopped,
            timestamp: Date.now(),
        };
    }
    restoreSnapshot(snapshot) {
        this.pendingRequests.clear();
        this.hashIndex.clear();
        this.stagedWrites.clear();
        for (const req of snapshot.pendingRequests) {
            this.pendingRequests.set(req.id, { ...req });
            this.hashIndex.set(req.commandHash, req.id);
        }
        for (const st of snapshot.stagedWrites) {
            this.stagedWrites.set(st.id, { ...st });
        }
        this.isEstopped = snapshot.isEstopped;
        this.totalEvaluated = snapshot.totalEvaluated;
        this.totalApproved = snapshot.totalApproved;
        this.totalDenied = snapshot.totalDenied;
        this.totalEstopped = snapshot.totalEstopped;
    }
    clear() {
        this.pendingRequests.clear();
        this.hashIndex.clear();
        this.stagedWrites.clear();
        this.auditLedger.length = 0;
        this.isEstopped = false;
        this.totalEvaluated = 0;
        this.totalApproved = 0;
        this.totalDenied = 0;
        this.totalEstopped = 0;
    }
}
