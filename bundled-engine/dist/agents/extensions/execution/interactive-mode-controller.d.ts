import type { LumiMonolith } from "../../../index.js";
export interface InteractiveSessionOptions {
    sessionId?: string;
    enableTelemetry?: boolean;
}
/**
 * InteractiveModeController (Pass 3 Ergonomic Enhancement).
 *
 * Provides industry-standard TUI interactive session with:
 * - Interactive Settings Modal (`SettingsModal`) via `/settings` / `Ctrl+S`
 * - Subsystem Health Diagnostic Audit Modal (`HealthDiagnosticModal`) via `/health` / `/status`
 * - Contextual Action Keyboard Ribbon Footer
 * - Framed Turn Cards & Categorized Slash Commands
 */
export declare class InteractiveModeController {
    executeInteractiveTurn(monolith: LumiMonolith, prompt: string, onProgress?: (label: string, percent: number) => void): Promise<string>;
    /**
     * Starts a rich, differential-rendering Terminal User Interface interactive session.
     */
    startInteractiveSession(monolith: LumiMonolith): Promise<void>;
    private startFallbackReadlineSession;
}
