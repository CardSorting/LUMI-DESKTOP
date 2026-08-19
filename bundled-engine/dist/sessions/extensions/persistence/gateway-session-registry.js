/**
 * GatewaySessionRegistry.
 * Absorbed from packages/server/src/sessions.ts (Pass 37 / ADR-012).
 *
 * Manages active LumiMonolith session instances on a server node.
 */
export class GatewaySessionRegistry {
    activeSessions = new Map();
    registerSession(monolith) {
        this.activeSessions.set(monolith.sessionContext.sessionId, monolith);
    }
    getSession(sessionId) {
        return this.activeSessions.get(sessionId);
    }
    unregisterSession(sessionId) {
        return this.activeSessions.delete(sessionId);
    }
    listSessions() {
        return Array.from(this.activeSessions.values()).map((m) => ({
            sessionId: m.sessionContext.sessionId,
            cwd: m.sessionContext.cwd,
            turnCount: m.sessionContext.turnCount,
            createdAt: m.sessionContext.createdAt,
        }));
    }
}
