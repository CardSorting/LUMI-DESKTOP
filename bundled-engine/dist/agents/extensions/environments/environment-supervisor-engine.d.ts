import type { ExecutionBackendType, ExecutionCommandResult, ExecutionCommandSpec, IBroccoliEnvironmentSubstrate, IExecutionEnvironmentAdapter, IEnvironmentSupervisorEngine } from "../../../core/contracts/environment.contracts.js";
/**
 * High-Level Multi-Backend Environment Supervisor Engine.
 *
 * Directs execution command requests to the active adapter (local, docker, etc.),
 * persists working directory updates, and coordinates graceful fallbacks.
 */
export declare class EnvironmentSupervisorEngine implements IEnvironmentSupervisorEngine {
    private readonly substrate;
    private readonly adapters;
    private activeBackend;
    constructor(substrate: IBroccoliEnvironmentSubstrate, adapters: readonly IExecutionEnvironmentAdapter[], defaultBackend?: ExecutionBackendType);
    setActiveBackend(backend: ExecutionBackendType): void;
    getActiveBackend(): ExecutionBackendType;
    getBackendAdapter(backend: ExecutionBackendType): IExecutionEnvironmentAdapter | undefined;
    execute(spec: ExecutionCommandSpec, sessionId?: string): Promise<ExecutionCommandResult>;
}
