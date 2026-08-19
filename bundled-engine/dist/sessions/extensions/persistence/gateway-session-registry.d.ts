import type { LumiMonolith } from "../../../index.js";
export interface ActiveSessionInfo {
    sessionId: string;
    cwd: string;
    turnCount: number;
    createdAt: number;
}
/**
 * GatewaySessionRegistry.
 * Absorbed from packages/server/src/sessions.ts (Pass 37 / ADR-012).
 *
 * Manages active LumiMonolith session instances on a server node.
 */
export declare class GatewaySessionRegistry {
    private readonly activeSessions;
    registerSession(monolith: LumiMonolith): void;
    getSession(sessionId: string): LumiMonolith | undefined;
    unregisterSession(sessionId: string): boolean;
    listSessions(): ActiveSessionInfo[];
}
