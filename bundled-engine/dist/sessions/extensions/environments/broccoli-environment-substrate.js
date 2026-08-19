/**
 * In-Memory Broccolidb Environment Substrate.
 *
 * Tracks active execution sessions, working directories, and execution counts
 * in zero-GC memory structures.
 */
export class BroccoliEnvironmentSubstrate {
    sessions = new Map();
    totalExecutions = 0;
    getSession(sessionId) {
        return this.sessions.get(sessionId);
    }
    saveSession(state) {
        this.sessions.set(state.sessionId, state);
    }
    listSessions() {
        return Array.from(this.sessions.values());
    }
    getExecutionCount() {
        return this.totalExecutions;
    }
    incrementExecutionCount() {
        this.totalExecutions++;
        return this.totalExecutions;
    }
    setExecutionCount(count) {
        this.totalExecutions = count;
    }
    clear() {
        this.sessions.clear();
        this.totalExecutions = 0;
    }
}
