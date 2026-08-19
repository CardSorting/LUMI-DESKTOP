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
export class BroccoliUniversalGuard {
    mode = "act";
    systemPressure = 0;
    joyEngine;
    joyGuard;
    modeController = new BroccoliAutomatedModeController();
    constructor(joyEngine = new BroccoliJoyZoningEngine()) {
        this.joyEngine = joyEngine;
        this.joyGuard = new BroccoliJoyZoningGuard(joyEngine);
    }
    /**
     * Updates current execution mode.
     */
    setMode(mode) {
        this.mode = mode;
    }
    /**
     * Returns active execution mode.
     */
    getMode() {
        return this.mode;
    }
    /**
     * Increments and checks system pressure strikes.
     */
    incrementPressure() {
        this.systemPressure++;
        return this.systemPressure;
    }
    /**
     * Resets accumulated system pressure strikes.
     */
    resetSystemPressure() {
        this.systemPressure = 0;
    }
    /**
     * Returns current diagnostic summary.
     */
    getSystemDiagnostics() {
        return `[UniversalGuard] Mode: ${this.mode.toUpperCase()}, Pressure Strikes: ${this.systemPressure}`;
    }
}
