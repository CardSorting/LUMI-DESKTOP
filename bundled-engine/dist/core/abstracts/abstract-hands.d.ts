import type { IHands } from "../contracts/tooling.contracts.js";
export declare abstract class AbstractHands implements IHands {
    writeFile(filePath: string, content: string): Promise<void>;
    editFile(filePath: string, target: string, replacement: string): Promise<boolean>;
    protected runRawProcess(command: string, cwd: string): Promise<{
        stdout: string;
        stderr: string;
        exitCode: number;
    }>;
}
