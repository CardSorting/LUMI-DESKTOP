import * as path from "node:path";
/**
 * WorkspaceIntelligenceEngine.
 * Absorbed from packages/codemarie/src/core/workspace-intelligence (Pass 13 / ADR-012).
 *
 * Maintains a persistent cognitive graph model of workspace package identity,
 * file structure topology, and architectural surfaces.
 */
export class WorkspaceIntelligenceEngine {
    cognitiveModel = null;
    async buildCognitiveModel(cwd, eyes) {
        let packageName = "unknown";
        let packageVersion = "0.0.0";
        const manifests = [];
        try {
            const pkgData = await eyes.readFile(path.join(cwd, "package.json"));
            manifests.push("package.json");
            const parsed = JSON.parse(pkgData.content);
            if (typeof parsed.name === "string")
                packageName = parsed.name;
            if (typeof parsed.version === "string")
                packageVersion = parsed.version;
        }
        catch {
            // Manifest unreadable
        }
        const architecturalSurfaces = [];
        let topologyNodeCount = 0;
        try {
            const entries = await eyes.listDirectory(cwd);
            topologyNodeCount = entries.length;
            for (const surface of ["src", "packages", ".wiki", ".agents", "docs"]) {
                if (entries.includes(surface)) {
                    architecturalSurfaces.push(surface);
                }
            }
        }
        catch {
            // Directory listing fallback
        }
        const model = {
            packageName,
            packageVersion,
            cwd,
            architecturalSurfaces,
            manifests,
            topologyNodeCount,
            lastIndexedAt: Date.now(),
        };
        this.cognitiveModel = model;
        return model;
    }
    getCognitiveModel() {
        return this.cognitiveModel;
    }
}
