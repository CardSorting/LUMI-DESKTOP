import type { ExecutionBackendType, ExecutionCommandResult, ExecutionCommandSpec, IExecutionEnvironmentAdapter, ISecretScrubber, SecurityIsolationProfile } from "../../../core/contracts/environment.contracts.js";
/**
 * Hardened Docker Execution Environment Adapter.
 *
 * Runs commands inside isolated container sandboxes with dropped capabilities,
 * no new privileges, and memory/PID limits.
 */
export declare class DockerEnvironmentAdapter implements IExecutionEnvironmentAdapter {
    readonly backendType: ExecutionBackendType;
    private readonly secretScrubber;
    private readonly defaultImage;
    private readonly defaultProfile;
    constructor(secretScrubber: ISecretScrubber, defaultImage?: string, profile?: Partial<SecurityIsolationProfile>);
    isAvailable(): Promise<boolean>;
    synthesizeDockerArgs(spec: ExecutionCommandSpec): readonly string[];
    executeCommand(spec: ExecutionCommandSpec): Promise<ExecutionCommandResult>;
}
