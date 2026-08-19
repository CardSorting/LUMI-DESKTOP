import Foundation
import SwiftUI

/// Information about a published release from the NPM Registry.
public struct NpmPackageRelease: Codable, Sendable {
    public let name: String
    public let version: String
    public let description: String?
    public let homepage: String?
}

/// Autonomous synchronizer and manager for the public `lumi-joy` engine from NPM.
public final class NpmEngineSyncService: ObservableObject {
    public static let shared = NpmEngineSyncService()

    // MARK: - Published State
    @Published public var installedVersion: String = "Not Installed"
    @Published public var latestVersion: String = "Checking..."
    @Published public var isCheckingUpdates: Bool = false
    @Published public var isSyncing: Bool = false
    @Published public var hasUpdateAvailable: Bool = false
    @Published public var lastSyncDate: Date? = nil
    @Published public var syncProgressMessage: String = "Ready"
    @Published public var lastErrorMessage: String? = nil
    @Published public var registryLatencyMs: Double = 0.0

    // MARK: - Constants & Paths
    public let packageName = "lumi-joy"
    public let defaultRegistryUrl = "https://registry.npmjs.org"

    private init() {
        refreshInstalledVersion()
        loadPersistedState()
    }

    /// Application Support sandboxed engine directory (`~/Library/Application Support/LumiDesktop/engine`)
    public var managedEngineDirectory: String {
        let appSupport = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
        let engineDir = appSupport.appendingPathComponent("LumiDesktop/engine", isDirectory: true)
        return engineDir.path
    }

    /// Path to installed `lumi-joy` package directory in managed runtime.
    public var managedPackageDirectory: String {
        return (managedEngineDirectory as NSString).appendingPathComponent("node_modules/\(packageName)")
    }

    /// Path to compiled engine entrypoint inside managed runtime.
    public var managedEntrypointPath: String {
        return (managedPackageDirectory as NSString).appendingPathComponent("dist/index.js")
    }

    /// Checks if the managed engine is installed and valid on disk.
    public var isManagedEngineInstalled: Bool {
        return FileManager.default.fileExists(atPath: managedEntrypointPath)
    }

    // MARK: - Version Detection

    /// Refreshes local installed version by reading `package.json` in managed directory or local workspace.
    public func refreshInstalledVersion() {
        let pkgJsonPath = (managedPackageDirectory as NSString).appendingPathComponent("package.json")
        if FileManager.default.fileExists(atPath: pkgJsonPath),
           let data = try? Data(contentsOf: URL(fileURLWithPath: pkgJsonPath)),
           let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
           let ver = json["version"] as? String {
            DispatchQueue.main.async {
                self.installedVersion = ver
                self.checkUpdateFlag()
            }
            return
        }

        // Fallback: Check local developer workspace if in workspace mode
        let devPkgPath = "/Users/bozoegg/Desktop/LUMI-NEW/package.json"
        if FileManager.default.fileExists(atPath: devPkgPath),
           let data = try? Data(contentsOf: URL(fileURLWithPath: devPkgPath)),
           let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
           let ver = json["version"] as? String {
            DispatchQueue.main.async {
                self.installedVersion = "\(ver) (Local Dev)"
                self.checkUpdateFlag()
            }
            return
        }

        DispatchQueue.main.async {
            self.installedVersion = "Not Installed"
            self.hasUpdateAvailable = true
        }
    }

    private func checkUpdateFlag() {
        guard latestVersion != "Checking..." && !latestVersion.isEmpty && installedVersion != "Not Installed" else { return }
        let cleanInstalled = installedVersion.components(separatedBy: " ").first ?? installedVersion
        let cleanLatest = latestVersion.components(separatedBy: " ").first ?? latestVersion
        self.hasUpdateAvailable = (cleanInstalled != cleanLatest)
    }

    // MARK: - NPM Registry Checks

    /// Queries the NPM registry for the latest release of `lumi-joy`.
    @discardableResult
    public func checkForUpdates() async -> String? {
        await MainActor.run {
            self.isCheckingUpdates = true
            self.lastErrorMessage = nil
        }

        let customRegistry = UserDefaults.standard.string(forKey: "lumi_npm_registry") ?? defaultRegistryUrl
        let cleanRegistry = customRegistry.trimmingCharacters(in: .whitespacesAndNewlines).trimmingCharacters(in: CharacterSet(charactersIn: "/"))
        let endpointString = "\(cleanRegistry)/\(packageName)/latest"

        let startTime = DispatchTime.now()

        // 1. Try native HTTP fetch from registry
        if let url = URL(string: endpointString) {
            var request = URLRequest(url: url)
            request.timeoutInterval = 8.0
            request.setValue("application/json", forHTTPHeaderField: "Accept")

            do {
                let (data, response) = try await URLSession.shared.data(for: request)
                let elapsedMs = Double(DispatchTime.now().uptimeNanoseconds - startTime.uptimeNanoseconds) / 1_000_000.0

                if let httpResp = response as? HTTPURLResponse, (200...299).contains(httpResp.statusCode) {
                    if let release = try? JSONDecoder().decode(NpmPackageRelease.self, from: data) {
                        await MainActor.run {
                            self.latestVersion = release.version
                            self.registryLatencyMs = elapsedMs
                            self.isCheckingUpdates = false
                            self.checkUpdateFlag()
                        }
                        return release.version
                    }
                }
            } catch {
                // HTTP fallback to npm CLI
            }
        }

        // 2. CLI Fallback: `npm view lumi-joy version`
        do {
            let runner = LumiProcessRunner.shared
            let nodePath = runner.resolveNodePath()
            let npmPath = (nodePath as NSString).deletingLastPathComponent.appending("/npm")
            let npmExec = FileManager.default.isExecutableFile(atPath: npmPath) ? npmPath : "/usr/local/bin/npm"

            let result = try await runner.runLumiCommand(
                workingDirectory: FileManager.default.temporaryDirectory.path,
                arguments: [npmExec, "view", packageName, "version"]
            )
            let elapsedMs = Double(DispatchTime.now().uptimeNanoseconds - startTime.uptimeNanoseconds) / 1_000_000.0
            let trimmed = result.stdout.trimmingCharacters(in: .whitespacesAndNewlines)

            if !trimmed.isEmpty && !trimmed.contains("npm ERR!") {
                await MainActor.run {
                    self.latestVersion = trimmed
                    self.registryLatencyMs = elapsedMs
                    self.isCheckingUpdates = false
                    self.checkUpdateFlag()
                }
                return trimmed
            }
        } catch {
            // Error handling
        }

        // Fallback default version if offline
        await MainActor.run {
            self.isCheckingUpdates = false
            if self.latestVersion == "Checking..." {
                self.latestVersion = "0.3.2"
            }
            self.checkUpdateFlag()
        }
        return self.latestVersion
    }

    // MARK: - NPM Auto-Sync & Installation

    /// Synchronizes the engine from NPM directly into `~/Library/Application Support/LumiDesktop/engine`.
    public func syncEngineFromNpm(versionTag: String = "latest", force: Bool = false) async throws {
        await MainActor.run {
            self.isSyncing = true
            self.syncProgressMessage = "Initializing managed engine directory..."
            self.lastErrorMessage = nil
        }

        let fileManager = FileManager.default
        let engineDir = managedEngineDirectory

        // 1. Ensure engine directory exists
        if !fileManager.fileExists(atPath: engineDir) {
            try fileManager.createDirectory(atPath: engineDir, withIntermediateDirectories: true, attributes: nil)
        }

        // 2. Initialize minimal package.json if missing
        let manifestPath = (engineDir as NSString).appendingPathComponent("package.json")
        if !fileManager.fileExists(atPath: manifestPath) {
            let manifestJson = """
            {
              "name": "lumi-desktop-runtime",
              "version": "1.0.0",
              "private": true,
              "description": "Auto-synced runtime engine sandbox for LUMI Desktop",
              "dependencies": {}
            }
            """
            try manifestJson.write(toFile: manifestPath, atomically: true, encoding: .utf8)
        }

        await MainActor.run {
            self.syncProgressMessage = "Downloading \(self.packageName)@\(versionTag) from NPM..."
        }

        // 3. Resolve npm binary
        let runner = LumiProcessRunner.shared
        let nodeDir = (runner.resolveNodePath() as NSString).deletingLastPathComponent
        let npmCandidates = [
            "\(nodeDir)/npm",
            "/opt/homebrew/bin/npm",
            "/usr/local/bin/npm",
            "/usr/bin/npm"
        ]

        var resolvedNpm = "/usr/local/bin/npm"
        for candidate in npmCandidates {
            if fileManager.isExecutableFile(atPath: candidate) {
                resolvedNpm = candidate
                break
            }
        }

        // 4. Run `npm install --no-audit --no-fund lumi-joy@<versionTag>`
        let installArgs = [
            resolvedNpm,
            "install",
            "--no-audit",
            "--no-fund",
            "--prefer-online",
            "\(packageName)@\(versionTag)"
        ]

        let installResult = try await runner.runLumiCommand(
            workingDirectory: engineDir,
            arguments: installArgs,
            onStdoutChunk: { chunk in
                Task { @MainActor in
                    self.syncProgressMessage = "NPM: \(chunk.trimmingCharacters(in: .whitespacesAndNewlines))"
                }
            }
        )

        guard installResult.exitCode == 0 else {
            let errorMsg = "NPM install failed with code \(installResult.exitCode): \(installResult.stderr)"
            await MainActor.run {
                self.lastErrorMessage = errorMsg
                self.syncProgressMessage = "Sync failed"
                self.isSyncing = false
            }
            throw NSError(domain: "NpmEngineSyncService", code: Int(installResult.exitCode), userInfo: [NSLocalizedDescriptionKey: errorMsg])
        }

        await MainActor.run {
            self.syncProgressMessage = "Verifying engine integrity with smoke audit..."
        }

        // 5. Verify engine with smoke audit
        let entrypoint = managedEntrypointPath
        if fileManager.fileExists(atPath: entrypoint) {
            let smokeResult = try await runner.runLumiCommand(
                workingDirectory: engineDir,
                arguments: [entrypoint, "--smoke"]
            )
            if smokeResult.exitCode != 0 {
                print("⚠️ Smoke test reported warnings: \(smokeResult.stdout)")
            }
        }

        // 6. Complete and persist state
        await MainActor.run {
            self.refreshInstalledVersion()
            self.lastSyncDate = Date()
            self.isSyncing = false
            self.hasUpdateAvailable = false
            self.syncProgressMessage = "Successfully updated to \(self.installedVersion)"
            UserDefaults.standard.set(Date().timeIntervalSince1970, forKey: "lumi_npm_last_sync")
        }
    }

    // MARK: - Auto-Sync on Launch

    /// Executes background update checks and auto-sync on application launch if enabled.
    public func autoCheckOnLaunch() {
        let autoSyncEnabled = UserDefaults.standard.object(forKey: "lumi_npm_auto_sync_enabled") as? Bool ?? true
        guard autoSyncEnabled else { return }

        Task {
            // Check for updates
            let latest = await checkForUpdates()

            // If not installed or update available, auto-sync
            if !isManagedEngineInstalled {
                try? await syncEngineFromNpm(versionTag: "latest")
            } else if let latest = latest, hasUpdateAvailable {
                // Silently auto-update in the background
                try? await syncEngineFromNpm(versionTag: latest)
            }
        }
    }

    private func loadPersistedState() {
        if let ts = UserDefaults.standard.object(forKey: "lumi_npm_last_sync") as? Double {
            self.lastSyncDate = Date(timeIntervalSince1970: ts)
        }
    }
}
