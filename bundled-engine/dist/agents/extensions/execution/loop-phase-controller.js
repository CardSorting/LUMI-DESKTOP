import { BroccoliQueryLoopOrchestrator } from "./broccolidb-query-loop.js";
/**
 * LoopPhaseController.
 * Absorbed from packages/utils/src/loop-phase.ts (Pass 50 / ADR-012).
 *
 * Tracks and controls fine-grained phase transitions during agent loop execution.
 */
export class LoopPhaseController {
    currentPhase = "idle";
    history = [];
    queryLoop = new BroccoliQueryLoopOrchestrator();
    setPhase(nextPhase) {
        if (this.currentPhase === nextPhase)
            return;
        const event = {
            previousPhase: this.currentPhase,
            currentPhase: nextPhase,
            timestamp: Date.now(),
        };
        this.history.push(event);
        this.currentPhase = nextPhase;
    }
    getPhase() {
        return this.currentPhase;
    }
    getHistory() {
        return this.history;
    }
}
