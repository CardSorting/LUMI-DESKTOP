import { BroccoliVerificationPipeline } from "../../../agents/extensions/intelligence/broccolidb-verification-pipeline.js";
import { BroccoliContextDiagnosisService } from "./broccolidb-context-diagnosis.js";
export interface ExceptionRecord {
    id: string;
    timestamp: number;
    message: string;
    stack?: string;
    severity: "warning" | "error" | "fatal";
}
export interface PostmortemReport {
    generatedAt: number;
    totalExceptions: number;
    fatalCount: number;
    records: readonly ExceptionRecord[];
    healthy: boolean;
}
/**
 * Pass 88: Postmortem Diagnostic
 * Ingests crash diagnostic & exception reporting concepts from `packages/utils/src/postmortem.ts`.
 * Captures process exceptions, tracks system stability, and generates postmortem diagnostic reports.
 */
export declare class PostmortemDiagnostic {
    private records;
    private fatalCount;
    readonly verificationPipeline: BroccoliVerificationPipeline;
    readonly contextDiagnosis: BroccoliContextDiagnosisService;
    constructor();
    recordException(err: Error | string, severity?: "warning" | "error" | "fatal"): ExceptionRecord;
    generateReport(): PostmortemReport;
    hasFatalCrash(): boolean;
    reset(): void;
}
