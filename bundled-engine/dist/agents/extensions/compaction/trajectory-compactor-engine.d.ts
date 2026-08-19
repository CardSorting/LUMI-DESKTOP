import type { CompressedTurnSummary, IBroccoliCompressionSubstrate, IDeterministicToolPruner, IHeadTailBudgetGovernor, ITrajectoryCompactorEngine, TokenWindowBudget } from "../../../core/contracts/compression.contracts.js";
/**
 * High-Level Trajectory Compactor Engine.
 *
 * Orchestrates multi-turn trajectory compaction into structured, byte-stable
 * LUMI-CONTEXT summary blocks while preserving initial system prompt anchors,
 * active tail reasoning turns, and prompt cache prefix stability.
 */
export declare class TrajectoryCompactorEngine implements ITrajectoryCompactorEngine {
    private readonly substrate;
    private readonly budgetGovernor;
    private readonly toolPruner;
    constructor(substrate: IBroccoliCompressionSubstrate, budgetGovernor: IHeadTailBudgetGovernor, toolPruner: IDeterministicToolPruner);
    generateSummaryId(startTurn: number, endTurn: number, timestamp?: number): string;
    compactTrajectory(turns: readonly {
        turnIndex: number;
        role: string;
        content: string;
    }[], budget: TokenWindowBudget): {
        compactedTurns: readonly {
            turnIndex: number;
            role: string;
            content: string;
        }[];
        summary?: CompressedTurnSummary;
        tokensSaved: number;
    };
}
