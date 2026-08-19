import * as fs from "node:fs/promises";
import * as path from "node:path";
export class SessionVfs {
    stagedFiles;
    constructor() {
        this.stagedFiles = new Map();
    }
    stageWrite(filePath, content) {
        const normalized = path.normalize(filePath);
        this.stagedFiles.set(normalized, {
            path: normalized,
            content,
            isDeleted: false,
            timestamp: Date.now(),
        });
    }
    stageDelete(filePath) {
        const normalized = path.normalize(filePath);
        this.stagedFiles.set(normalized, {
            path: normalized,
            content: "",
            isDeleted: true,
            timestamp: Date.now(),
        });
    }
    getFile(filePath) {
        return this.stagedFiles.get(path.normalize(filePath));
    }
    hasStaged(filePath) {
        return this.stagedFiles.has(path.normalize(filePath));
    }
    unstage(filePath) {
        return this.stagedFiles.delete(path.normalize(filePath));
    }
    clear() {
        this.stagedFiles.clear();
    }
    exportStaged() {
        return Array.from(this.stagedFiles.values());
    }
    async commitAll() {
        const committedPaths = [];
        for (const overlay of this.stagedFiles.values()) {
            if (overlay.isDeleted) {
                try {
                    await fs.unlink(overlay.path);
                    committedPaths.push(overlay.path);
                }
                catch {
                    // Ignore if missing
                }
            }
            else {
                const dir = path.dirname(overlay.path);
                await fs.mkdir(dir, { recursive: true });
                await fs.writeFile(overlay.path, overlay.content, "utf-8");
                committedPaths.push(overlay.path);
            }
        }
        this.stagedFiles.clear();
        return committedPaths;
    }
}
