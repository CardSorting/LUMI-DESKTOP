export class AgentConfig {
    modelName;
    systemPrompt;
    maxTurns;
    temperature;
    constructor(options) {
        this.modelName = options.modelName;
        this.systemPrompt = options.systemPrompt;
        this.maxTurns = options.maxTurns;
        this.temperature = options.temperature;
    }
    static createDefault() {
        return new AgentConfig({
            modelName: "gemini-3.6-flash",
            systemPrompt: "You are LUMI, an advanced agentic assistant.",
            maxTurns: 30,
            temperature: 0.2,
        });
    }
}
