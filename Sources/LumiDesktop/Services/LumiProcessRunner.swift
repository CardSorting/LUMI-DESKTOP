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

    /// Resolves the LUMI engine directory prioritizing bundled private engine over external paths.
    public func resolveEngineLocation() -> EngineLocation {
        let fileManager = FileManager.default

        // 1. Check if bundled inside LUMI.app/Contents/Resources/engine
        if let resourceURL = Bundle.main.resourceURL {
            let bundledEngine = resourceURL.appendingPathComponent("engine")
            let bundledDist = bundledEngine.appendingPathComponent("dist/index.js")
            if fileManager.fileExists(atPath: bundledDist.path) {
                return EngineLocation(
                    workingDirectory: bundledEngine.path,
                    entrypointArguments: ["dist/index.js"],
                    isBundled: true,
                    description: "Bundled Private LUMI-JOY Engine (App Resources)"
                )
            }
        }

        // 2. Check local bundled-engine directory within LUMI-DESKTOP root
        let appBundleLocalEngine = "/Users/bozoegg/Desktop/LUMI-DESKTOP/bundled-engine"
        let localDist = "\(appBundleLocalEngine)/dist/index.js"
        if fileManager.fileExists(atPath: localDist) {
            return EngineLocation(
                workingDirectory: appBundleLocalEngine,
                entrypointArguments: ["dist/index.js"],
                isBundled: true,
                description: "Local Bundled Engine (bundled-engine/)"
            )
        }

        // 3. Check user configured workspace path from UserDefaults
        if let userPath = UserDefaults.standard.string(forKey: "lumi_workspace_path"), !userPath.isEmpty {
            let expanded = NSString(string: userPath).expandingTildeInPath
            let distPath = (expanded as NSString).appendingPathComponent("dist/index.js")
            let srcPath = (expanded as NSString).appendingPathComponent("src/index.ts")
            if fileManager.fileExists(atPath: distPath) {
                return EngineLocation(
                    workingDirectory: expanded,
                    entrypointArguments: ["dist/index.js"],
                    isBundled: false,
                    description: "User Custom Workspace (Compiled dist/)"
                )
            } else if fileManager.fileExists(atPath: srcPath) {
                return EngineLocation(
                    workingDirectory: expanded,
                    entrypointArguments: ["--import", "tsx", "src/index.ts"],
                    isBundled: false,
                    description: "User Custom Workspace (TypeScript src/)"
                )
            }
        }

        // 4. Fallback to developer workspace path if present
        let devPath = "/Users/bozoegg/Desktop/LUMI-NEW"
        let devDist = "\(devPath)/dist/index.js"
        let devSrc = "\(devPath)/src/index.ts"
        if fileManager.fileExists(atPath: devDist) {
            return EngineLocation(
                workingDirectory: devPath,
                entrypointArguments: ["dist/index.js"],
                isBundled: false,
                description: "Developer Workspace (/Users/bozoegg/Desktop/LUMI-NEW/dist)"
            )
        } else if fileManager.fileExists(atPath: devSrc) {
            return EngineLocation(
                workingDirectory: devPath,
                entrypointArguments: ["--import", "tsx", "src/index.ts"],
                isBundled: false,
                description: "Developer Workspace (/Users/bozoegg/Desktop/LUMI-NEW/src)"
            )
        }

        // Default fallback to local directory
        return EngineLocation(
            workingDirectory: FileManager.default.currentDirectoryPath,
            entrypointArguments: ["dist/index.js"],
            isBundled: false,
            description: "Current Working Directory"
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
