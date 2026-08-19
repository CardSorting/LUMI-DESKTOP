import type { EngineTickInput, EngineTickResult, IAgentEngine } from "../contracts/agent.contracts.js";
import type { AgentConfig } from "../../agents/base/agent-config.js";
import type { SessionContext } from "../../sessions/base/session-context.js";
import type { AbstractSessionStore } from "./abstract-session-store.js";
import type { AbstractToolRegistry } from "./abstract-tool-registry.js";
/**
 * Template Method Abstract Base Class for Deterministic Agent Game Engine.
 * Enforces the deterministic frame tick lifecycle:
 * tick() -> preTick() -> executeTick() -> postTick() -> renderTelemetry() -> EngineTickResult
 */
export declare abstract class AbstractAgentEngine implements IAgentEngine {
    readonly config: AgentConfig;
    readonly sessionContext: SessionContext;
    readonly sessionStore: AbstractSessionStore;
    readonly toolRegistry: AbstractToolRegistry;
    constructor(config: AgentConfig, sessionContext: SessionContext, sessionStore: AbstractSessionStore, toolRegistry: AbstractToolRegistry);
    tick(input: EngineTickInput): Promise<EngineTickResult>;
    protected abstract preTick(input: EngineTickInput): Promise<void>;
    protected abstract executeTick(input: EngineTickInput): Promise<EngineTickResult>;
    protected abstract postTick(result: EngineTickResult): Promise<void>;
}
