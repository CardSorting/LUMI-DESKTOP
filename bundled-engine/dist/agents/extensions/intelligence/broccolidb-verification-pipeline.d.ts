/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 137: Zero-Dependency Broccoli Verification Pipeline
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/orchestration/VerificationPipeline.ts).
 * Performs 2-phase post-mutation verification comparing baseline reports vs post-audit findings (introducedFindings, resolvedFindings),
 * invariant compliance checks, and gate status evaluation. Zero external npm dependencies.
 */
export interface VerificationFinding {
    id: string;
    filePath: string;
    message: string;
    line?: number;
    severity: "error" | "warning";
}
export interface VerificationReport {
    sessionId: string;
    executionId: string;
    verifiedAt: number;
    passed: boolean;
    introducedFindings: VerificationFinding[];
    resolvedFindings: VerificationFinding[];
    invariantViolations: string[];
}
export declare class BroccoliVerificationPipeline {
    private findingKey;
    /**
     * Verifies post-mutation code integrity against a pre-edit baseline report.
     */
    verify(params: {
        sessionId: string;
        executionId: string;
        baselineFindings: VerificationFinding[];
        postMutationFindings: VerificationFinding[];
        invariantViolations: string[];
    }): VerificationReport;
}
