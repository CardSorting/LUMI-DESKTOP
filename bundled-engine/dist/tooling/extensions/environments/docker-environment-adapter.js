import { exec } from "node:child_process";
import { promisify } from "node:util";
const execAsync = promisify(exec);
/**
 * Hardened Docker Execution Environment Adapter.
 *
 * Runs commands inside isolated container sandboxes with dropped capabilities,
 * no new privileges, and memory/PID limits.
 */
export class DockerEnvironmentAdapter {
    backendType = "docker";
    secretScrubber;
    defaultImage;
    defaultProfile;
    constructor(secretScrubber, defaultImage = "node:22-alpine", profile) {
        this.secretScrubber = secretScrubber;
        this.defaultImage = defaultImage;
        this.defaultProfile = {
            capDropAll: true,
            noNewPrivileges: true,
            readOnlyRoot: false,
            secretScrubbing: true,
            pidLimit: 100,
            memoryLimitMb: 512,
            timeoutMs: 30000,
            ...profile,
        };
    }
    async isAvailable() {
        try {
            const { stdout } = await execAsync("docker --version");
            return stdout.includes("Docker version");
        }
        catch {
            return false;
        }
    }
    synthesizeDockerArgs(spec) {
        const cwd = spec.cwd ?? process.cwd();
        const args = [
            "run",
            "--rm",
            "-i",
            "-w",
            "/workspace",
            "-v",
            `${cwd}:/workspace`,
        ];
        if (this.defaultProfile.capDropAll) {
            args.push("--cap-drop", "ALL");
        }
        if (this.defaultProfile.noNewPrivileges) {
            args.push("--security-opt", "no-new-privileges");
        }
        if (this.defaultProfile.pidLimit > 0) {
            args.push("--pids-limit", String(this.defaultProfile.pidLimit));
        }
        if (this.defaultProfile.memoryLimitMb > 0) {
            args.push("-m", `${this.defaultProfile.memoryLimitMb}m`);
        }
        // Add clean environment variables
        const baseEnv = spec.env ?? process.env;
        const cleanEnv = this.secretScrubber.scrubEnvironment(baseEnv);
        for (const [k, v] of Object.entries(cleanEnv)) {
            if (k.length > 0 && /^[A-Z0-9_]+$/i.test(k) && !k.includes("PATH")) {
                args.push("-e", `${k}=${v}`);
            }
        }
        args.push(this.defaultImage);
        // Command
        const cmdStr = spec.args && spec.args.length > 0
            ? `${spec.command} ${spec.args.join(" ")}`
            : spec.command;
        args.push("sh", "-c", cmdStr);
        return args;
    }
    async executeCommand(spec) {
        const startedAt = Date.now();
        const cwd = spec.cwd ?? process.cwd();
        const timeoutMs = spec.timeoutMs ?? this.defaultProfile.timeoutMs;
        const available = await this.isAvailable();
        if (!available) {
            return {
                stdout: "",
                stderr: "Docker daemon is not available or not installed in current environment.",
                exitCode: 127,
                durationMs: Date.now() - startedAt,
                timedOut: false,
                backendUsed: "docker",
                workingDirectory: cwd,
            };
        }
        const dockerArgs = this.synthesizeDockerArgs(spec);
        const fullCmd = `docker ${dockerArgs.map((a) => (a.includes(" ") || a.includes(":") ? `"${a}"` : a)).join(" ")}`;
        try {
            const { stdout, stderr } = await execAsync(fullCmd, {
                cwd,
                timeout: timeoutMs,
            });
            return {
                stdout: stdout.toString(),
                stderr: stderr.toString(),
                exitCode: 0,
                durationMs: Date.now() - startedAt,
                timedOut: false,
                backendUsed: "docker",
                workingDirectory: cwd,
            };
        }
        catch (err) {
            const execErr = err;
            return {
                stdout: execErr.stdout?.toString() ?? "",
                stderr: execErr.stderr?.toString() ?? (err instanceof Error ? err.message : String(err)),
                exitCode: execErr.code ?? 1,
                durationMs: Date.now() - startedAt,
                timedOut: Boolean(execErr.killed),
                backendUsed: "docker",
                workingDirectory: cwd,
            };
        }
    }
}
