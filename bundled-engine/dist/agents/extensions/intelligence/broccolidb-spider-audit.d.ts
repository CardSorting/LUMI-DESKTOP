/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 122: Zero-Dependency Broccoli Spider Forensic Audit Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/SpiderService.ts, core/policy/SpiderEngine.ts).
 * Performs 2-phase structural scoping audits, ghost symbol detection, file physical reality checks
 * (virtual VFS topology vs real disk stat), and topology link graph verification. Zero external npm dependencies.
 */
export interface SpiderAuditItem {
    id: string;
    type: "ghost-symbol" | "missing-file" | "dangling-reference" | "unresolved-import";
    file: string;
    line?: number;
    symbolName: string;
    recommendation: string;
    severity: "high" | "medium" | "low";
}
export interface SpiderAuditReport {
    timestamp: number;
    evaluatedFilesCount: number;
    issues: SpiderAuditItem[];
    healthScore: number;
}
export declare class BroccoliSpiderAuditEngine {
    private readonly workspaceRoot;
    constructor(workspaceRoot?: string);
    /**
     * Scans a file's content for unresolved imports and ghost symbols.
     */
    auditFileContent(filePath: string, content: string): SpiderAuditItem[];
    /**
     * Verifies file physical reality against real file system disk stat checks (Two-Lock Check).
     */
    verifyFileReality(filePaths: string[]): Promise<{
        existing: string[];
        missing: string[];
    }>;
    /**
     * Runs a complete forensic structural spider audit over file entries.
     */
    runFullAudit(fileEntries: Array<{
        path: string;
        content: string;
    }>): Promise<SpiderAuditReport>;
}
