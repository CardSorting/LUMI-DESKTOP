import type { ISubagentVfsBrancher } from "../../../core/contracts/delegation.contracts.js";
import { SessionVfs } from "../vfs/session-vfs.js";
/**
 * SubagentVfsBrancher.
 * Absorbed under ADR-015 (AKD-DSO Osmosis Paradigm).
 *
 * Coordinates in-memory copy-on-write virtual file overlays for subagents,
 * allowing isolated mutations without mutating the parent session's VFS until committed.
 */
export declare class SubagentVfsBrancher implements ISubagentVfsBrancher {
    private readonly overlays;
    private readonly parentVfsStore;
    registerParentVfs(sessionId: string, vfs: SessionVfs): void;
    createBranchOverlay(parentSessionId: string, subagentSessionId: string): void;
    getSubagentVfs(subagentSessionId: string): SessionVfs | undefined;
    commitBranchOverlay(subagentSessionId: string): readonly string[];
    discardBranchOverlay(subagentSessionId: string): void;
    getActiveOverlayCount(): number;
}
