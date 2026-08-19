import type { ClassifiedFault, IDeterministicErrorClassifier, IJitteredBackoffGovernor } from "../../../core/contracts/fault.contracts.js";
/**
 * Deterministic Provider Error Classifier.
 *
 * Provides structured classification of API errors, HTTP statuses, and error codes
 * into normalized fault categories and actionable recovery directives.
 */
export declare class DeterministicErrorClassifier implements IDeterministicErrorClassifier {
    private readonly backoffGovernor;
    constructor(backoffGovernor: IJitteredBackoffGovernor);
    private extractStatus;
    private extractMessage;
    private extractErrorCode;
    classify(error: unknown, options?: {
        provider?: string;
        model?: string;
        statusCode?: number;
        headers?: Record<string, string | string[] | undefined>;
    }): ClassifiedFault;
}
