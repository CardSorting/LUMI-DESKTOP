import type { Eyes } from "../../base/eyes.js";
export interface SkillManifest {
    name: string;
    description: string;
    location: string;
    body: string;
}
export declare class SkillsIngestor {
    private readonly eyes;
    constructor(eyes: Eyes);
    discoverSkills(workspaceRoot: string): Promise<SkillManifest[]>;
    parseSkillMarkdown(folderName: string, filePath: string, rawContent: string): SkillManifest;
    formatSkillsContext(manifests: SkillManifest[]): string;
}
