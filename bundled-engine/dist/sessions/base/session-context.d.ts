export interface SessionContextOptions {
    sessionId: string;
    cwd: string;
    maxTurnHistory?: number;
}
export declare class SessionContext {
    readonly sessionId: string;
    cwd: string;
    turnCount: number;
    readonly maxTurnHistory: number;
    readonly createdAt: number;
    constructor(options: SessionContextOptions);
    incrementTurn(): number;
    setCwd(newCwd: string): void;
}
