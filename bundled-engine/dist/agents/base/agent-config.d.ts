export interface AgentConfigOptions {
    modelName: string;
    systemPrompt: string;
    maxTurns: number;
    temperature: number;
}
export declare class AgentConfig {
    readonly modelName: string;
    readonly systemPrompt: string;
    readonly maxTurns: number;
    readonly temperature: number;
    constructor(options: AgentConfigOptions);
    static createDefault(): AgentConfig;
}
