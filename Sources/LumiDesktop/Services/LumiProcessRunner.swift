import Foundation

public struct ProcessOutput: Sendable {
    public let stdout: String
    public let stderr: String
    public let exitCode: Int32
    public let durationMs: Double
}

public struct EngineLocation: Sendable {
    public let workingDirectory: String
    public let entrypointArguments: [String]
    public let isBundled: Bool
    public let description: String
}

/// Manages low-level async execution of the LUMI Node.js engine and CLI commands.
public final class LumiProcessRunner: Sendable {
    public static let shared = LumiProcessRunner()

    private init() {}

    /// Auto-detects standard Node.js binary location on macOS.
    public func resolveNodePath() -> String {
        let fileManager = FileManager.default

        // 1. Check if node is bundled inside application Resources
        if let resourceURL = Bundle.main.resourceURL {
            let bundledNode = resourceURL.appendingPathComponent("node").path
            if fileManager.isExecutableFile(atPath: bundledNode) {
                return bundledNode
            }
        }

        // 2. Standard macOS Homebrew / Local paths
        let standardCandidates = [
            "/opt/homebrew/bin/node",
            "/usr/local/bin/node",
            "/usr/bin/node"
        ]
        for path in standardCandidates {
            if fileManager.isExecutableFile(atPath: path) {
                return path
            }
        }

        // 3. Scan NVM versions dynamically
        let nvmBasePath = NSString(string: "~/.nvm/versions/node").expandingTildeInPath
        if let versions = try? fileManager.contentsOfDirectory(atPath: nvmBasePath) {
            let sortedVersions = versions.sorted()
            for ver in sortedVersions.reversed() {
                let candidate = "\(nvmBasePath)/\(ver)/bin/node"
                if fileManager.isExecutableFile(atPath: candidate) {
                    return candidate
                }
            }
        }

        return "/opt/homebrew/bin/node"
    }

    /// Resolves the LUMI engine directory prioritizing the synced managed NPM engine (`~/Library/Application Support/LumiDesktop/engine`) or active developer workspace.
    public func resolveEngineLocation() -> EngineLocation {
        let fileManager = FileManager.default
        let engineSource = UserDefaults.standard.string(forKey: "lumi_engine_source") ?? "npm"
        let syncService = NpmEngineSyncService.shared
        let managedEntrypoint = syncService.managedEntrypointPath

        // 1. Managed Public NPM Engine (~/Library/Application Support/LumiDesktop/engine) — Default & Synced
        if engineSource == "npm" || engineSource == "synced" {
            if fileManager.fileExists(atPath: managedEntrypoint) {
                let ver = syncService.installedVersion
                return EngineLocation(
                    workingDirectory: syncService.managedEngineDirectory,
                    entrypointArguments: [managedEntrypoint],
                    isBundled: false,
                    description: "Synced NPM Engine (lumi-joy@\(ver))"
                )
            }
        }

        // 2. Developer Workspace (/Users/bozoegg/Desktop/LUMI-NEW) — Only when explicitly configured for local workspace dev
        if engineSource == "workspace" {
            let devPath = UserDefaults.standard.string(forKey: "lumi_workspace_path") ?? "/Users/bozoegg/Desktop/LUMI-NEW"
            let expanded = NSString(string: devPath).expandingTildeInPath
            let devDist = "\(expanded)/dist/index.js"
            let devSrc = "\(expanded)/src/index.ts"

            if fileManager.fileExists(atPath: devDist) {
                return EngineLocation(
                    workingDirectory: expanded,
                    entrypointArguments: [devDist],
                    isBundled: false,
                    description: "Live Developer Workspace (Compiled: \(devDist))"
                )
            } else if fileManager.fileExists(atPath: devSrc) {
                return EngineLocation(
                    workingDirectory: expanded,
                    entrypointArguments: ["--import", "tsx", devSrc],
                    isBundled: false,
                    description: "Live Developer Workspace (TypeScript: \(devSrc))"
                )
            }
        }

        // 3. Fallback to managed entrypoint if it exists
        if fileManager.fileExists(atPath: managedEntrypoint) {
            let ver = syncService.installedVersion
            return EngineLocation(
                workingDirectory: syncService.managedEngineDirectory,
                entrypointArguments: [managedEntrypoint],
                isBundled: false,
                description: "Synced NPM Engine (lumi-joy@\(ver))"
            )
        }

        // 4. Global NPM Binary
        let globalCandidates = [
            "/opt/homebrew/bin/lumi",
            "/usr/local/bin/lumi",
            "/opt/homebrew/bin/lumi-joy",
            "/usr/local/bin/lumi-joy"
        ]
        for candidate in globalCandidates {
            if fileManager.isExecutableFile(atPath: candidate) {
                return EngineLocation(
                    workingDirectory: FileManager.default.temporaryDirectory.path,
                    entrypointArguments: [candidate],
                    isBundled: false,
                    description: "Global NPM CLI (\(candidate))"
                )
            }
        }

        // 5. Final fallback
        let devPath = UserDefaults.standard.string(forKey: "lumi_workspace_path") ?? "/Users/bozoegg/Desktop/LUMI-NEW"
        let expanded = NSString(string: devPath).expandingTildeInPath
        let devDist = "\(expanded)/dist/index.js"
        let devSrc = "\(expanded)/src/index.ts"
        return EngineLocation(
            workingDirectory: syncService.managedEngineDirectory,
            entrypointArguments: fileManager.fileExists(atPath: managedEntrypoint) ? [managedEntrypoint] : (fileManager.fileExists(atPath: devDist) ? [devDist] : ["--import", "tsx", devSrc]),
            isBundled: false,
            description: "Managed NPM Synced Engine"
        )
    }

    /// Executes a command in the background with streaming callback.
    public func runLumiCommand(
        workingDirectory: String,
        arguments: [String],
        environment: [String: String] = [:],
        timeoutSeconds: Double = 90.0,
        onStdoutChunk: (@Sendable (String) -> Void)? = nil,
        onStderrChunk: (@Sendable (String) -> Void)? = nil
    ) async throws -> ProcessOutput {
        let startTime = DispatchTime.now()

        return try await withCheckedThrowingContinuation { continuation in
            DispatchQueue.global(qos: .userInitiated).async {
                let process = Process()
                let nodePath = self.resolveNodePath()

                process.executableURL = URL(fileURLWithPath: nodePath)
                process.currentDirectoryURL = URL(fileURLWithPath: workingDirectory)

                var env = ProcessInfo.processInfo.environment
                env["PATH"] = "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin:\(env["PATH"] ?? "")"
                for (k, v) in environment {
                    env[k] = v
                }
                process.environment = env
                process.arguments = arguments

                let stdoutPipe = Pipe()
                let stderrPipe = Pipe()
                process.standardOutput = stdoutPipe
                process.standardError = stderrPipe

                var stdoutData = Data()
                var stderrData = Data()
                let stdoutLock = NSLock()
                let stderrLock = NSLock()

                stdoutPipe.fileHandleForReading.readabilityHandler = { handle in
                    let data = handle.availableData
                    if !data.isEmpty {
                        stdoutLock.lock()
                        stdoutData.append(data)
                        stdoutLock.unlock()

                        if let text = String(data: data, encoding: .utf8) {
                            onStdoutChunk?(text)
                        }
                    }
                }

                stderrPipe.fileHandleForReading.readabilityHandler = { handle in
                    let data = handle.availableData
                    if !data.isEmpty {
                        stderrLock.lock()
                        stderrData.append(data)
                        stderrLock.unlock()

                        if let text = String(data: data, encoding: .utf8) {
                            onStderrChunk?(text)
                        }
                    }
                }

                do {
                    try process.run()

                    // Safety watchdog timer: allow generous time for full LLM agent execution (90s)
                    let timeoutWorkItem = DispatchWorkItem {
                        if process.isRunning {
                            process.terminate()
                        }
                    }
                    DispatchQueue.global().asyncAfter(deadline: .now() + timeoutSeconds, execute: timeoutWorkItem)

                    process.waitUntilExit()
                    timeoutWorkItem.cancel()

                    stdoutPipe.fileHandleForReading.readabilityHandler = nil
                    stderrPipe.fileHandleForReading.readabilityHandler = nil

                    let endTime = DispatchTime.now()
                    let nanoTime = endTime.uptimeNanoseconds - startTime.uptimeNanoseconds
                    let durationMs = Double(nanoTime) / 1_000_000.0

                    let finalStdout = String(data: stdoutData, encoding: .utf8) ?? ""
                    let finalStderr = String(data: stderrData, encoding: .utf8) ?? ""

                    let result = ProcessOutput(
                        stdout: finalStdout,
                        stderr: finalStderr,
                        exitCode: process.terminationStatus,
                        durationMs: durationMs
                    )
                    continuation.resume(returning: result)
                } catch {
                    continuation.resume(throwing: error)
                }
            }
        }
    }
}
