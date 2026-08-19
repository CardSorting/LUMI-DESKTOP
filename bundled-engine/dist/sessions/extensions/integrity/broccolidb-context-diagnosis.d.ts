/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 149: Zero-Dependency Broccoli Context Diagnosis Service
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/DiagnosisService.ts).
 * Evaluates epistemic context health audits (diagnoseContext), calculating graph health scores (0-100),
 * detecting stale/unverified/contradictory node counts, and flagging high-entropy items. Zero external npm dependencies.
 */
export interface DiagnosisKnowledgeNode {
    id: string;
    createdAt: number;
    confidence: number;
    contradictionCount: number;
    verified: boolean;
}
export interface ContextHealthReport {
    score: number;
    gaps: string[];
    metrics: {
        staleCount: number;
        contradictionCount: number;
        unverifiedCount: number;
        highEntropyNodes: string[];
    };
    diagnosedAt: number;
}
export declare class BroccoliContextDiagnosisService {
    /**
     * Performs an epistemic context health audit across a set of knowledge nodes.
     */
    diagnoseContext(nodes: DiagnosisKnowledgeNode[]): ContextHealthReport;
}
