/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 125: Zero-Dependency Broccoli System Invariant Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/InvariantEngine.ts).
 * Performs system invariant auditing, scanning workspace disk surfaces and source code text
 * for banned database files, security bypass symbols, and structural compliance violations. Zero external npm dependencies.
 */
export interface SystemInvariantViolation {
    id: string;
    type: "banned-file" | "banned-symbol" | "security-bypass" | "isolation-breach";
    target: string;
    line?: number;
    message: string;
    severity: "high" | "medium" | "low";
}
export interface InvariantAuditReport {
    timestamp: number;
    scannedFilesCount: number;
    violations: SystemInvariantViolation[];
    passed: boolean;
}
export declare class BroccoliSystemInvariantEngine {
    private readonly workspaceRoot;
    constructor(workspaceRoot?: string);
    /**
     * Audits workspace disk surfaces for banned files or illegal sqlite database artifacts.
     */
    auditDiskInvariants(): Promise<SystemInvariantViolation[]>;
    /**
     * Audits source code text for banned security bypass patterns or unvalidated SQL/eval calls.
     */
    auditCodeContent(filePath: string, content: string): SystemInvariantViolation[];
    /**
     * Executes a full system invariant audit across workspace surfaces.
     */
    runFullInvariantAudit(codeFiles: Array<{
        path: string;
        content: string;
    }>): Promise<InvariantAuditReport>;
}
