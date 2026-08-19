/**
 * deterministic-acp-engine.ts
 *
 * Deterministic JSON-RPC 2.0 protocol engine for Agent Client Protocol (Phase 99 / ADR-129).
 * Formats multi-file changesets, unified diff previews, line-numbered changes, and interactive approval cards.
 */
import type { AcpDiffCard, AcpMultiFileChangeset, AcpRpcRequest, AcpRpcResponse } from "../../../core/contracts/acp.contracts.js";
export declare class DeterministicAcpEngine {
    /**
     * Parses JSON-RPC 2.0 requests from editors.
     */
    parseRpcRequest(rawJson: string): AcpRpcRequest | undefined;
    /**
     * Creates standard JSON-RPC 2.0 response envelope.
     */
    createRpcResponse(id: string | number, result?: Record<string, unknown>, error?: {
        code: number;
        message: string;
        data?: unknown;
    }): AcpRpcResponse;
    /**
     * Generates a line-by-line unified diff and counts additions/deletions.
     */
    formatUnifiedDiff(original?: string, modified?: string, filePath?: string): {
        diffText: string;
        additions: number;
        deletions: number;
    };
    /**
     * Compiles an approachable multi-file changeset review card mirroring Cursor Composer.
     */
    compileDiffCard(changeset: AcpMultiFileChangeset): AcpDiffCard;
}
