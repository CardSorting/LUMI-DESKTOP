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
        // Check if node is bundled inside application Resources
        if let resourceURL = Bundle.main.resourceURL {
            let bundledNode = resourceURL.appendingPathComponent("node").path
            if FileManager.default.isExecutableFile(atPath: bundledNode) {
                return bundledNode
            }
        }

        let candidates = [
            "/opt/homebrew/bin/node",
            "/usr/local/bin/node",
            "~/.nvm/versions/node/$(ls ~/.nvm/versions/node 2>/dev/null | tail -n 1)/bin/node",
            "/usr/bin/node"
        ]

        let fileManager = FileManager.default
        for path in candidates {
            let expanded = NSString(string: path).expandingTildeInPath
            if fileManager.isExecutableFile(atPath: expanded) {
                return expanded
            }
        }
        return "/usr/local/bin/node"
    }

    /// Resolves the LUMI engine directory prioritizing the auto-synced public NPM engine (`lumi-joy`) or active developer workspace.
    public func resolveEngineLocation() -> EngineLocation {
        let fileManager = FileManager.default
        let engineSource = UserDefaults.standard.string(forKey: "lumi_engine_source") ?? "npm"

        // 1. Developer Workspace Override (if selected or custom workspace configured)
        if engineSource == "workspace" || UserDefaults.standard.bool(forKey: "lumi_use_dev_workspace") {
            let customPath = UserDefaults.standard.string(forKey: "lumi_workspace_path") ?? "/Users/bozoegg/Desktop/LUMI-NEW"
            let expanded = NSString(string: customPath).expandingTildeInPath
            let distPath = (expanded as NSString).appendingPathComponent("dist/index.js")
            let srcPath = (expanded as NSString).appendingPathComponent("src/index.ts")

            if fileManager.fileExists(atPath: distPath) {
                return EngineLocation(
                    workingDirectory: expanded,
                    entrypointArguments: [distPath],
                    isBundled: false,
                    description: "Developer Workspace (Compiled: \(distPath))"
                )
            } else if fileManager.fileExists(atPath: srcPath) {
                return EngineLocation(
                    workingDirectory: expanded,
                    entrypointArguments: ["--import", "tsx", srcPath],
                    isBundled: false,
                    description: "Developer Workspace (TypeScript: \(srcPath))"
                )
            }
        }

        // 2. Managed Public NPM Engine (~/Library/Application Support/LumiDesktop/engine)
        let syncService = NpmEngineSyncService.shared
        let managedEntrypoint = syncService.managedEntrypointPath
        if fileManager.fileExists(atPath: managedEntrypoint) {
            let ver = syncService.installedVersion
            return EngineLocation(
                workingDirectory: syncService.managedEngineDirectory,
                entrypointArguments: [managedEntrypoint],
                isBundled: false,
                description: "Public NPM Engine (lumi-joy@\(ver))"
            )
        }

        // 3. Check Global NPM Binary or Global Node Module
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

        // 4. Fallback to developer workspace /Users/bozoegg/Desktop/LUMI-NEW if present
        let devPath = "/Users/bozoegg/Desktop/LUMI-NEW"
        let devDist = "\(devPath)/dist/index.js"
        let devSrc = "\(devPath)/src/index.ts"
        if fileManager.fileExists(atPath: devDist) {
            return EngineLocation(
                workingDirectory: devPath,
                entrypointArguments: [devDist],
                isBundled: false,
                description: "Local Workspace Fallback (/Users/bozoegg/Desktop/LUMI-NEW/dist)"
            )
        } else if fileManager.fileExists(atPath: devSrc) {
            return EngineLocation(
                workingDirectory: devPath,
                entrypointArguments: ["--import", "tsx", devSrc],
                isBundled: false,
                description: "Local Workspace Fallback (/Users/bozoegg/Desktop/LUMI-NEW/src)"
            )
        }

        // 5. Managed Engine Directory Bootstrap fallback
        return EngineLocation(
            workingDirectory: syncService.managedEngineDirectory,
            entrypointArguments: [managedEntrypoint],
            isBundled: false,
            description: "Auto-Sync Public NPM Engine (~/Library/Application Support/LumiDesktop/engine)"
        )
    }

    /// Executes a command in the background with streaming callback.
    public func runLumiCommand(
        workingDirectory: String,
        arguments: [String],
        environment: [String: String] = [:],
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
                    process.waitUntilExit()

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
