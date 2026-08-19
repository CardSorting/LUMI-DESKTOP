import { GitIgnoreFilter } from "./git-ignore-filter.js";
export interface FileTreeNode {
    relativePath: string;
    isDirectory: boolean;
    sizeBytes?: number;
}
/**
 * WorkspaceTreeWalker.
 * Absorbed in Pass 68 (ADR-036 / ADR-012).
 *
 * Traverses workspace directories recursively respecting .gitignore filters.
 */
export declare class WorkspaceTreeWalker {
    private readonly gitIgnoreFilter;
    constructor(gitIgnoreFilter?: GitIgnoreFilter);
    walk(rootDir: string, currentSubDir?: string): Promise<FileTreeNode[]>;
}
