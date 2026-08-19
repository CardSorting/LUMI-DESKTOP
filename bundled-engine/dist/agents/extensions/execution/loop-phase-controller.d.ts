import { BroccoliQueryLoopOrchestrator } from "./broccolidb-query-loop.js";
export type LoopPhase = "idle" | "thinking" | "tool_execution" | "response_generation" | "compacting" | "failed";
export interface PhaseTransitionEvent {
    previousPhase: LoopPhase;
    currentPhase: LoopPhase;
    timestamp: number;
}
/**
 * LoopPhaseController.
 * Absorbed from packages/utils/src/loop-phase.ts (Pass 50 / ADR-012).
 *
 * Tracks and controls fine-grained phase transitions during agent loop execution.
 */
export declare class LoopPhaseController {
    private currentPhase;
    private readonly history;
    readonly queryLoop: BroccoliQueryLoopOrchestrator;
    setPhase(nextPhase: LoopPhase): void;
    getPhase(): LoopPhase;
    getHistory(): readonly PhaseTransitionEvent[];
}
