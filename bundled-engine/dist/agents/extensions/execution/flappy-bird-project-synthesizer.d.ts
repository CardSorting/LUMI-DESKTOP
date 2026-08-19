export declare const FLAPPY_BIRD_PROJECT_DIRECTORY = "flappy-bird-react-vite";
export interface SynthesizedProjectFile {
    path: string;
    content: string;
}
export interface SynthesizedFlappyBirdProject {
    directoryName: typeof FLAPPY_BIRD_PROJECT_DIRECTORY;
    files: readonly SynthesizedProjectFile[];
}
export interface WrittenFlappyBirdProject extends SynthesizedFlappyBirdProject {
    outputDirectory: string;
    writtenFiles: string[];
}
/** Generates a complete, deterministic React + TypeScript + Vite Flappy Bird project. */
export declare class FlappyBirdProjectSynthesizer {
    synthesize(): SynthesizedFlappyBirdProject;
    writeProject(parentDirectory: string): WrittenFlappyBirdProject;
    private packageJson;
    private indexHtml;
    private rootTsconfig;
    private appTsconfig;
    private nodeTsconfig;
    private viteConfig;
    private mainTsx;
    private gameEngineTs;
    private appTsx;
    private stylesCss;
    private readme;
}
