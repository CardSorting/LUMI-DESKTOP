import * as fs from "node:fs/promises";
import * as path from "node:path";
import { exec } from "node:child_process";
import { promisify } from "node:util";
const execAsync = promisify(exec);
export class AbstractHands {
    async writeFile(filePath, content) {
        const parentDir = path.dirname(filePath);
        await fs.mkdir(parentDir, { recursive: true });
        await fs.writeFile(filePath, content, "utf-8");
    }
    async editFile(filePath, target, replacement) {
        const content = await fs.readFile(filePath, "utf-8");
        if (!content.includes(target)) {
            return false;
        }
        const updated = content.replace(target, replacement);
        await fs.writeFile(filePath, updated, "utf-8");
        return true;
    }
    async runRawProcess(command, cwd) {
        try {
            const { stdout, stderr } = await execAsync(command, { cwd });
            return { stdout, stderr, exitCode: 0 };
        }
        catch (err) {
            const errorObj = err;
            return {
                stdout: errorObj.stdout ?? "",
                stderr: errorObj.stderr ?? String(err),
                exitCode: errorObj.code ?? 1,
            };
        }
    }
}
