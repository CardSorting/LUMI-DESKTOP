/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 175: Zero-Dependency Broccoli Universal Guard
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/UniversalGuard.ts.
 * Serves as a unified, singleton authority for all Joy-Zoning architectural policy enforcement,
 * system pressure management, and execution mode tracking (plan vs act). Zero external npm dependencies.
 */
import { BroccoliJoyZoningEngine } from "./broccolidb-joy-zoning.js";
import { BroccoliJoyZoningGuard } from "./broccolidb-joy-zoning-guard.js";
import { BroccoliAutomatedModeController } from "../../../agents/extensions/execution/broccolidb-mode-controller.js";
export type ExecutionMode = "plan" | "act" | "auto";
export declare class BroccoliUniversalGuard {
    private mode;
    private systemPressure;
    readonly joyEngine: BroccoliJoyZoningEngine;
    readonly joyGuard: BroccoliJoyZoningGuard;
    readonly modeController: BroccoliAutomatedModeController;
    constructor(joyEngine?: BroccoliJoyZoningEngine);
    /**
     * Updates current execution mode.
     */
    setMode(mode: ExecutionMode): void;
    /**
     * Returns active execution mode.
     */
    getMode(): ExecutionMode;
    /**
     * Increments and checks system pressure strikes.
     */
    incrementPressure(): number;
    /**
     * Resets accumulated system pressure strikes.
     */
    resetSystemPressure(): void;
    /**
     * Returns current diagnostic summary.
     */
    getSystemDiagnostics(): string;
}
