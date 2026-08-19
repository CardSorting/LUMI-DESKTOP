/**
 * v4a-patch-supervisor.ts
 *
 * Master supervisor coordinating V4A patch parsing, atomic multi-file application,
 * working tree diff collection, and in-memory substrate tracking (Phase 119 / ADR-095 / Target #52).
 */
export class V4aPatchSupervisor {
    substrate;
    patchEngine;
    constructor(substrate, patchEngine) {
        this.substrate = substrate;
        this.patchEngine = patchEngine;
    }
    parsePatch(patchContent) {
        const parseResult = this.patchEngine.parseV4aPatch(patchContent);
        if (parseResult.success) {
            const hunkCount = parseResult.operations.reduce((acc, op) => acc + (op.hunks?.length ?? 0), 0);
            this.substrate.recordParsedPatch(hunkCount);
        }
        return parseResult;
    }
    applyPatch(patchContent, vfsReader, vfsWriter) {
        const parsed = this.parsePatch(patchContent);
        if (!parsed.success) {
            const failResult = {
                success: false,
                appliedOperations: 0,
                modifiedFiles: [],
                error: `Patch parse failed: ${parsed.error}`,
            };
            this.substrate.recordAppliedPatch(failResult);
            return failResult;
        }
        const applyResult = this.patchEngine.applyV4aOperations(parsed.operations, vfsReader, vfsWriter);
        this.substrate.recordAppliedPatch(applyResult);
        return applyResult;
    }
    async collectWorkingDiff(cwd, mode = "working", paths = []) {
        return this.patchEngine.collectWorkingDiff(cwd, mode, paths);
    }
    getPatchHistory() {
        return this.substrate.getPatchHistory();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
