import { BroccoliVerificationPipeline } from "../../../agents/extensions/intelligence/broccolidb-verification-pipeline.js";
import { BroccoliContextDiagnosisService } from "./broccolidb-context-diagnosis.js";
/**
 * Pass 88: Postmortem Diagnostic
 * Ingests crash diagnostic & exception reporting concepts from `packages/utils/src/postmortem.ts`.
 * Captures process exceptions, tracks system stability, and generates postmortem diagnostic reports.
 */
export class PostmortemDiagnostic {
    records;
    fatalCount;
    verificationPipeline = new BroccoliVerificationPipeline();
    contextDiagnosis = new BroccoliContextDiagnosisService();
    constructor() {
        this.records = [];
        this.fatalCount = 0;
    }
    recordException(err, severity = "error") {
        const message = typeof err === "string" ? err : err.message;
        const stack = typeof err === "string" ? undefined : err.stack;
        const id = `exp-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        const record = {
            id,
            timestamp: Date.now(),
            message,
            stack,
            severity,
        };
        this.records.push(record);
        if (severity === "fatal") {
            this.fatalCount++;
        }
        return record;
    }
    generateReport() {
        return {
            generatedAt: Date.now(),
            totalExceptions: this.records.length,
            fatalCount: this.fatalCount,
            records: [...this.records],
            healthy: this.fatalCount === 0,
        };
    }
    hasFatalCrash() {
        return this.fatalCount > 0;
    }
    reset() {
        this.records = [];
        this.fatalCount = 0;
    }
}
