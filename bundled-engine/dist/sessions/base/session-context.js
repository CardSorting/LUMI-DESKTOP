export class SessionContext {
    sessionId;
    cwd;
    turnCount;
    maxTurnHistory;
    createdAt;
    constructor(options) {
        this.sessionId = options.sessionId;
        this.cwd = options.cwd;
        this.turnCount = 0;
        this.maxTurnHistory = options.maxTurnHistory ?? 100;
        this.createdAt = Date.now();
    }
    incrementTurn() {
        this.turnCount += 1;
        return this.turnCount;
    }
    setCwd(newCwd) {
        this.cwd = newCwd;
    }
}
