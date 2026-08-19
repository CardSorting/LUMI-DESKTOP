/**
 * [LAYER: AGENT EXTENSION]
 * Pass 179: Zero-Dependency Broccoli Automated Mode Controller
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/ModeController logic.
 * Manages automated state machine transitions between Plan Mode and Act Mode, enforcing read-only
 * research during Plan Mode and active transaction tracking during Act Mode. Zero external npm dependencies.
 */
export type ModeState = "plan" | "act";
export interface ModeGateResult {
    allowed: boolean;
    reason?: string;
}
export declare class BroccoliAutomatedModeController {
    private state;
    private planTurnCount;
    private actTurnCount;
    constructor(initialState?: ModeState);
    /**
     * Transitions active mode state.
     */
    transitionMode(newState: ModeState): ModeState;
    /**
     * Returns current mode state.
     */
    getMode(): ModeState;
    /**
     * Increments turn count for current mode.
     */
    advanceTurn(): void;
    /**
     * Validates if a tool invocation is allowed in the current mode state.
     */
    canExecuteToolInMode(toolName: string): ModeGateResult;
    /**
     * Returns strategic mode advisory.
     */
    getModeAdvisory(): string;
}
