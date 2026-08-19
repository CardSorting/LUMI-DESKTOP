/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 182: Zero-Dependency Broccoli Stability Forensics
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/StabilityForensics.ts.
 * Verifies architectural evidence cited in Plan and Act Mode reviews, detecting phantom path citations,
 * conversational context grounding, and structural hash integrity. Zero external npm dependencies.
 */
export interface ForensicVerificationResult {
    errors: string[];
    warnings: string[];
    citedPaths: string[];
}
export declare class BroccoliStabilityForensics {
    private readonly workspaceRoot;
    constructor(workspaceRoot?: string);
    /**
     * Verifies all file path citations in plan or act review markdown text.
     */
    verifyEvidenceVerification(content: string, conversationalHistoryPaths?: string[]): ForensicVerificationResult;
}
