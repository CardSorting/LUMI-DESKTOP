import { SessionVfs } from "../vfs/session-vfs.js";
/**
 * SubagentVfsBrancher.
 * Absorbed under ADR-015 (AKD-DSO Osmosis Paradigm).
 *
 * Coordinates in-memory copy-on-write virtual file overlays for subagents,
 * allowing isolated mutations without mutating the parent session's VFS until committed.
 */
export class SubagentVfsBrancher {
    overlays = new Map();
    parentVfsStore = new Map();
    registerParentVfs(sessionId, vfs) {
        this.parentVfsStore.set(sessionId, vfs);
    }
    createBranchOverlay(parentSessionId, subagentSessionId) {
        const parentVfs = this.parentVfsStore.get(parentSessionId);
        const branchVfs = new SessionVfs();
        if (parentVfs) {
            // Clone staged files to subagent overlay
            for (const overlay of parentVfs.exportStaged()) {
                if (!overlay.isDeleted) {
                    branchVfs.stageWrite(overlay.path, overlay.content);
                }
                else {
                    branchVfs.stageDelete(overlay.path);
                }
            }
        }
        this.overlays.set(subagentSessionId, {
            parentSessionId,
            vfs: branchVfs,
        });
    }
    getSubagentVfs(subagentSessionId) {
        return this.overlays.get(subagentSessionId)?.vfs;
    }
    commitBranchOverlay(subagentSessionId) {
        const overlay = this.overlays.get(subagentSessionId);
        if (!overlay) {
            return [];
        }
        const parentVfs = this.parentVfsStore.get(overlay.parentSessionId);
        const committedFiles = [];
        if (parentVfs) {
            for (const fileOverlay of overlay.vfs.exportStaged()) {
                if (!fileOverlay.isDeleted) {
                    parentVfs.stageWrite(fileOverlay.path, fileOverlay.content);
                }
                else {
                    parentVfs.stageDelete(fileOverlay.path);
                }
                committedFiles.push(fileOverlay.path);
            }
        }
        this.overlays.delete(subagentSessionId);
        return Object.freeze(committedFiles);
    }
    discardBranchOverlay(subagentSessionId) {
        this.overlays.delete(subagentSessionId);
    }
    getActiveOverlayCount() {
        return this.overlays.size;
    }
}
