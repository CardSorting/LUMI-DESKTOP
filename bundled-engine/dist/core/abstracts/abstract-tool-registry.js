export class AbstractToolRegistry {
    eyes;
    hands;
    ears;
    tools;
    constructor(eyes, hands, ears) {
        this.eyes = eyes;
        this.hands = hands;
        this.ears = ears;
        this.tools = new Map();
    }
    registerTool(tool) {
        this.tools.set(tool.name, tool);
    }
    getTool(name) {
        return this.tools.get(name);
    }
    listTools() {
        return Array.from(this.tools.values());
    }
    async executeTool(name, args, cwd) {
        const tool = this.tools.get(name);
        if (!tool) {
            throw new Error(`Tool standard target '${name}' not found in registry`);
        }
        this.ears.emit("tool_start", "AbstractToolRegistry", { name, args });
        try {
            const result = await tool.execute(args, cwd);
            this.ears.emit("tool_success", "AbstractToolRegistry", { name, result });
            return result;
        }
        catch (err) {
            const errorMessage = err instanceof Error ? err.message : String(err);
            this.ears.emit("tool_error", "AbstractToolRegistry", { name, error: errorMessage });
            throw err;
        }
    }
}
