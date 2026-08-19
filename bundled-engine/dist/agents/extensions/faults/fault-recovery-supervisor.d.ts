import type { ClassifiedFault, IBroccoliFaultSubstrate, IDeterministicErrorClassifier, IFaultRecoverySupervisor, IJitteredBackoffGovernor } from "../../../core/contracts/fault.contracts.js";
/**
 * High-Level Fault Recovery Supervisor.
 *
 * Coordinates fault classification, calculates jittered backoffs based on attempt counts,
 * updates provider health in Broccolidb, and issues actionable recovery directives.
 */
export declare class FaultRecoverySupervisor implements IFaultRecoverySupervisor {
    private readonly classifier;
    private readonly backoffGovernor;
    private readonly substrate;
    constructor(classifier: IDeterministicErrorClassifier, backoffGovernor: IJitteredBackoffGovernor, substrate: IBroccoliFaultSubstrate);
    evaluateRecovery(error: unknown, context?: {
        provider?: string;
        model?: string;
        attemptCount?: number;
        statusCode?: number;
        headers?: Record<string, string | string[] | undefined>;
    }): ClassifiedFault;
}
