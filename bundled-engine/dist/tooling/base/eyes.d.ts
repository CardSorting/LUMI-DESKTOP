export interface FileReadOptions {
    startLine?: number;
    endLine?: number;
}
export interface FileViewResult {
    path: string;
    content: string;
    totalLines: number;
}
export declare class Eyes {
    readFile(filePath: string, options?: FileReadOptions): Promise<FileViewResult>;
    listDirectory(dirPath: string): Promise<string[]>;
    exists(targetPath: string): Promise<boolean>;
}
