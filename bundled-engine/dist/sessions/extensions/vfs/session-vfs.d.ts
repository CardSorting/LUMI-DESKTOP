export interface VfsFileOverlay {
    path: string;
    content: string;
    isDeleted: boolean;
    timestamp: number;
}
export declare class SessionVfs {
    private readonly stagedFiles;
    constructor();
    stageWrite(filePath: string, content: string): void;
    stageDelete(filePath: string): void;
    getFile(filePath: string): VfsFileOverlay | undefined;
    hasStaged(filePath: string): boolean;
    unstage(filePath: string): boolean;
    clear(): void;
    exportStaged(): VfsFileOverlay[];
    commitAll(): Promise<string[]>;
}
