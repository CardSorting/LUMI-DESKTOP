/**
 * Template Method Abstract Base Class for Deterministic Agent Game Engine.
 * Enforces the deterministic frame tick lifecycle:
 * tick() -> preTick() -> executeTick() -> postTick() -> renderTelemetry() -> EngineTickResult
 */
export class AbstractAgentEngine {
    config;
    sessionContext;
    sessionStore;
    toolRegistry;
    constructor(config, sessionContext, sessionStore, toolRegistry) {
        this.config = config;
        this.sessionContext = sessionContext;
        this.sessionStore = sessionStore;
        this.toolRegistry = toolRegistry;
    }
    async tick(input) {
        const timerLabel = `frame-${Date.now()}`;
        this.toolRegistry.ears.startTimer(timerLabel);
        // 1. Template Lifecycle Hook: Pre-Tick State Preparation
        await this.preTick(input);
        // 2. Template Lifecycle Hook: Core Deterministic Tick Execution
        const tickResult = await this.executeTick(input);
        const durationMs = this.toolRegistry.ears.endTimer(timerLabel);
        tickResult.durationMs = durationMs;
        // 3. Template Lifecycle Hook: Post-Tick Telemetry & State Audit
        await this.postTick(tickResult);
        return tickResult;
    }
}
