import type { Eyes } from "../../../tooling/base/eyes.js";
export interface WorkspaceCognitiveModel {
    packageName: string;
    packageVersion: string;
    cwd: string;
    architecturalSurfaces: string[];
    manifests: string[];
    topologyNodeCount: number;
    lastIndexedAt: number;
}
/**
 * WorkspaceIntelligenceEngine.
 * Absorbed from packages/codemarie/src/core/workspace-intelligence (Pass 13 / ADR-012).
 *
 * Maintains a persistent cognitive graph model of workspace package identity,
 * file structure topology, and architectural surfaces.
 */
export declare class WorkspaceIntelligenceEngine {
    private cognitiveModel;
    buildCognitiveModel(cwd: string, eyes: Eyes): Promise<WorkspaceCognitiveModel>;
    getCognitiveModel(): WorkspaceCognitiveModel | null;
}
