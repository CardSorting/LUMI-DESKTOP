import type { ExecutionBackendType, ExecutionCommandResult, ExecutionCommandSpec, IExecutionEnvironmentAdapter, ISecretScrubber } from "../../../core/contracts/environment.contracts.js";
/**
 * Deterministic Local Execution Environment Adapter.
 *
 * Spawns child processes locally with strict timeout enforcement,
 * environment secret scrubbing, and bounded stream output capture.
 */
export declare class LocalEnvironmentAdapter implements IExecutionEnvironmentAdapter {
    readonly backendType: ExecutionBackendType;
    private readonly secretScrubber;
    constructor(secretScrubber: ISecretScrubber);
    isAvailable(): Promise<boolean>;
    executeCommand(spec: ExecutionCommandSpec): Promise<ExecutionCommandResult>;
}
