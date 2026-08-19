/**
 * High-Level Multi-Backend Environment Supervisor Engine.
 *
 * Directs execution command requests to the active adapter (local, docker, etc.),
 * persists working directory updates, and coordinates graceful fallbacks.
 */
export class EnvironmentSupervisorEngine {
    substrate;
    adapters = new Map();
    activeBackend = "local";
    constructor(substrate, adapters, defaultBackend = "local") {
        this.substrate = substrate;
        this.activeBackend = defaultBackend;
        for (const adapter of adapters) {
            this.adapters.set(adapter.backendType, adapter);
        }
    }
    setActiveBackend(backend) {
        this.activeBackend = backend;
    }
    getActiveBackend() {
        return this.activeBackend;
    }
    getBackendAdapter(backend) {
        return this.adapters.get(backend);
    }
    async execute(spec, sessionId) {
        const targetBackend = spec.backend ?? this.activeBackend;
        const adapter = this.adapters.get(targetBackend) ?? this.adapters.get("local");
        if (!adapter) {
            return {
                stdout: "",
                stderr: `No execution adapter registered for backend '${targetBackend}'`,
                exitCode: 127,
                durationMs: 0,
                timedOut: false,
                backendUsed: targetBackend,
                workingDirectory: spec.cwd ?? process.cwd(),
            };
        }
        // Retrieve or create session state
        const currentSessionId = sessionId ?? "default-env-session";
        let session = this.substrate.getSession(currentSessionId);
        if (!session) {
            session = {
                sessionId: currentSessionId,
                backend: targetBackend,
                currentCwd: spec.cwd ?? process.cwd(),
                activeVariables: spec.env ?? {},
                executionCount: 0,
            };
        }
        // Merge session CWD if not explicitly overridden
        const effectiveSpec = {
            ...spec,
            cwd: spec.cwd ?? session.currentCwd,
            env: spec.env ? { ...session.activeVariables, ...spec.env } : session.activeVariables,
        };
        this.substrate.incrementExecutionCount();
        const result = await adapter.executeCommand(effectiveSpec);
        // Update session state
        const updatedSession = {
            ...session,
            backend: result.backendUsed,
            currentCwd: result.workingDirectory,
            executionCount: session.executionCount + 1,
        };
        this.substrate.saveSession(updatedSession);
        return result;
    }
}
