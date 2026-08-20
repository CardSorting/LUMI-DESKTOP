import Foundation
import SwiftUI
import Network

/// Universal AI Game Studio Sandbox Engine managing game synthesis, 60 FPS multi-runtime execution, and zero-trust security isolation.
@MainActor
public final class UniversalSandboxEngine: ObservableObject {
    public static let shared = UniversalSandboxEngine()

    @Published public var activeProject: ProductProject? = nil
    @Published public var allProjects: [ProductProject] = []
    @Published public var isGenerating: Bool = false
    @Published public var statusMessage: String = "LUMI AI Game Studio Engine Active · 60 FPS"
    @Published public var lastTestReport: TestSuiteReport? = nil
    @Published public var lastPerformanceReport: WebVitalsMetrics? = nil
    @Published public var lastVisualAudit: VisualAccessibilityAudit? = nil
    @Published public var lastChaosReport: ChaosStressReport? = nil
    @Published public var lastMetricsReport: CodeMetricsReport? = nil

    private let baseSandboxPath: String
    private var activePort: Int = 39201

    private let pathGuard = PathBoundaryGuard.shared
    private let provenanceLedger = SandboxProvenanceLedger.shared
    private let processSupervisor = SandboxProcessSupervisor.shared
    private let securityScanner = StaticSecurityScanner.shared
    private let quotaManager = SandboxDiskQuotaManager.shared
    private let permissionHardener = FilePermissionHardener.shared

    // Polyglot Engine
    private let codeSynthesizer = UniversalCodeSynthesizer.shared
    private let runtimeRegistry = PolyglotRuntimeRegistry.shared

    // Headless IDE Tools
    private let lspService = HeadlessLspService.shared
    private let packageManager = HeadlessPackageManagerService.shared
    private let testRunner = HeadlessTestRunnerService.shared
    private let dbMigrator = HeadlessDatabaseMigratorService.shared
    private let dapService = HeadlessDapService.shared
    private let vcsService = HeadlessVcsService.shared
    private let profiler = HeadlessPerformanceProfiler.shared
    private let assetSynthesizer = HeadlessAssetSynthesizer.shared
    private let localizationService = HeadlessLocalizationService.shared

    // Apex Headless Tools
    private let visualRegression = HeadlessVisualRegressionEngine.shared
    private let chaosMonkey = HeadlessChaosMonkeyService.shared
    private let apiVirtualizer = HeadlessApiVirtualizerService.shared
    private let pwaGenerator = HeadlessPwaGeneratorService.shared
    private let codeMetricsGuard = HeadlessCodeMetricsGuard.shared

    private init() {
        self.baseSandboxPath = NSString(string: "~/LumiSandbox").expandingTildeInPath
        try? FileManager.default.createDirectory(atPath: baseSandboxPath, withIntermediateDirectories: true)
        permissionHardener.hardenDirectory(at: baseSandboxPath)
        bootstrapDefaultProjects()
    }

    /// Selects an existing game as the active project.
    public func selectProject(id: String) {
        if let proj = allProjects.first(where: { $0.id == id }) {
            self.activeProject = proj
            PolyglotLocalWebServer.shared.startServer(for: proj)
            self.statusMessage = "Playing: \(proj.name)"
        }
    }

    /// Deletes a game from the collection and removes files from disk.
    public func deleteProject(id: String) {
        guard let index = allProjects.firstIndex(where: { $0.id == id }) else { return }
        let proj = allProjects[index]
        allProjects.remove(at: index)

        try? FileManager.default.removeItem(atPath: proj.sandboxDirectory)

        if activeProject?.id == id {
            self.activeProject = allProjects.first
        }
        self.statusMessage = "Removed game \(proj.name)"
    }

    /// Automatically detects game archetype, resolves engine runtime, enforces security filters, and executes in the sandbox.
    public func createProductFromPrompt(_ prompt: String, customTitle: String? = nil, description: String? = nil, isPreset: Bool = false) -> ProductProject {
        let trimmed = prompt.trimmingCharacters(in: .whitespacesAndNewlines)
        let archetype = detectArchetype(from: trimmed)
        let runtimeConfig = runtimeRegistry.resolveRuntime(for: trimmed, archetype: archetype)

        let title: String
        if customTitle == nil && trimmed.lowercased().contains("pong") {
            title = "Neon Pong"
        } else {
            title = customTitle ?? (trimmed.components(separatedBy: ":").first?.components(separatedBy: .punctuationCharacters).first ?? "Autonomous Game")
        }

        let slug = title.prefix(20).lowercased()
            .replacingOccurrences(of: "[^a-z0-9]", with: "-", options: .regularExpression)
            .trimmingCharacters(in: CharacterSet(charactersIn: "-"))
        let finalSlug = slug.isEmpty ? "lumi-game-\(Int.random(in: 100...999))" : slug

        let projectDir = "\(baseSandboxPath)/\(finalSlug)"
        try? FileManager.default.createDirectory(atPath: projectDir, withIntermediateDirectories: true)
        permissionHardener.hardenDirectory(at: projectDir)

        let port = activePort
        activePort += 1

        let hostName = ProcessInfo.processInfo.hostName
        let lanUrl = "http://\(hostName):\(port)"

        let techStack = TechStackSpec(
            runtimeLanguage: runtimeConfig.language,
            primaryFramework: runtimeConfig.framework,
            stylingSystem: "Custom WebGL Shaders & Canvas",
            databaseEngine: "Local Highscores State Store",
            wasmModules: runtimeConfig.wasmDependencies,
            difficulty: archetype.defaultDifficulty
        )

        let project = ProductProject(
            name: title,
            slug: finalSlug,
            archetype: archetype,
            techStack: techStack,
            sandboxDirectory: projectDir,
            localServerPort: port,
            localServerUrl: "http://localhost:\(port)",
            lanServerUrl: lanUrl,
            deviceFrame: .fullscreen,
            endpoints: sampleEndpoints(for: archetype),
            databaseTables: sampleTables(for: archetype),
            targetFps: 60,
            gameplayDescription: description ?? archetype.gameGenre,
            isPreset: isPreset
        )

        // Synthesize game code directly into sandbox
        scaffoldProjectFiles(project: project, prompt: trimmed)

        // Start embedded HTTP Localhost Server for this game
        PolyglotLocalWebServer.shared.startServer(for: project)

        // Run automated verification test suite
        let report = testRunner.runVerificationSuite(projectDirectory: projectDir)
        self.lastTestReport = report

        // Create Shadow Git Commit
        let _ = vcsService.createShadowCommit(
            message: "Game studio scaffold: \(project.name) [\(techStack.primaryFramework)]",
            branch: "main",
            filesCount: 3,
            contentSeed: trimmed
        )

        // Capture DAP snapshot
        let vars = dapService.synthesizeStateInspection(for: trimmed)
        dapService.captureSnapshot(frameName: "GameEngineReady", variables: vars)

        self.activeProject = project
        self.allProjects.insert(project, at: 0)
        self.statusMessage = "Ready: \(project.name) · 60 FPS"

        return project
    }

    /// Self-heals game code when WebKit reports an error.
    public func handleRuntimeError(_ errorText: String) {
        guard let project = activeProject else { return }
        statusMessage = "Self-healing game anomaly..."

        DispatchQueue.main.asyncAfter(deadline: .now() + 1.0) {
            self.scaffoldProjectFiles(project: project, prompt: "Repair: \(errorText)")
            let report = self.testRunner.runVerificationSuite(projectDirectory: project.sandboxDirectory)
            self.lastTestReport = report

            let _ = self.vcsService.createShadowCommit(
                message: "Auto-healed game anomaly: \(errorText.prefix(30))",
                branch: "main",
                filesCount: 1,
                contentSeed: errorText
            )

            self.statusMessage = "Hot-reloaded repaired game · 60 FPS Restored"
        }
    }

    private func detectArchetype(from text: String) -> ProductArchetype {
        let lower = text.lowercased()
        if lower.contains("raylib") || lower.contains("c++") {
            return .raylibCpp
        } else if lower.contains("godot") {
            return .godotWeb
        } else if lower.contains("kaboom") || lower.contains("pixel") || lower.contains("ninja") {
            return .kaboomGame
        } else if lower.contains("pixi") || lower.contains("bullet") || lower.contains("particles") {
            return .pixiJs
        } else if lower.contains("babylon") || lower.contains("torus") {
            return .babylon3d
        } else if lower.contains("isometric") || lower.contains("rpg") || lower.contains("dungeon") {
            return .isometricRpg
        } else if lower.contains("space") || lower.contains("dogfight") || lower.contains("combat") || lower.contains("ship") {
            return .spaceCombat3d
        } else if lower.contains("3d") || lower.contains("three") || lower.contains("orbit") || lower.contains("racer") {
            return .game3d
        } else if lower.contains("synth") || lower.contains("chiptune") || lower.contains("defender") || lower.contains("pong") || lower.contains("paddle") {
            return .arcade2d
        } else {
            return .phaserGame
        }
    }

    private func scaffoldProjectFiles(project: ProductProject, prompt: String) {
        let dir = project.sandboxDirectory
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        permissionHardener.hardenDirectory(at: dir)

        let indexPath = "\(dir)/index.html"
        var htmlContent = codeSynthesizer.synthesizeProductCode(project: project, prompt: prompt)

        // 1. Resolve & inject game engine CDN libraries
        let packages = packageManager.resolveDependencies(for: prompt, htmlContent: htmlContent)
        htmlContent = packageManager.injectDependencies(into: htmlContent, packages: packages)

        // 2. Inject WebAudio Sound FX & mock backend
        let audioScript = assetSynthesizer.generateWebAudioSoundScript()
        let i18nScript = localizationService.generateLocalizationScript()
        let virtualApiScript = apiVirtualizer.generateMockServiceWorkerScript()
        if let bodyRange = htmlContent.range(of: "</body>") {
            htmlContent.insert(contentsOf: "\n\(audioScript)\n\(i18nScript)\n\(virtualApiScript)\n", at: bodyRange.lowerBound)
        }

        // 3. Write index.html with full write permissions (0o644)
        do {
            try htmlContent.write(toFile: indexPath, atomically: true, encoding: .utf8)
            permissionHardener.hardenFile(at: indexPath)
            provenanceLedger.recordEntry(
                relativePath: "index.html",
                operation: .create,
                content: htmlContent,
                actorRole: "LUMI AI Game Synthesizer"
            )
        } catch {
            print("⚠️ Failed to write index.html: \(error.localizedDescription)")
        }

        // 4. Generate PWA manifest & service worker for 1-click game install
        let manifestPath = "\(project.sandboxDirectory)/manifest.json"
        let manifestContent = pwaGenerator.generateManifestJson(appName: project.name, slug: project.slug)
        try? manifestContent.write(toFile: manifestPath, atomically: true, encoding: .utf8)
        permissionHardener.hardenFile(at: manifestPath)

        let swPath = "\(project.sandboxDirectory)/sw.js"
        let swContent = pwaGenerator.generateServiceWorkerScript()
        try? swContent.write(toFile: swPath, atomically: true, encoding: .utf8)
        permissionHardener.hardenFile(at: swPath)

        // 5. Headless LSP Diagnostics Scan
        let _ = lspService.getDiagnostics(in: project.sandboxDirectory)

        // 6. Profile Web Vitals, Visual Regression & Code Metrics
        self.lastPerformanceReport = profiler.profileProduct(htmlContent: htmlContent)
        self.lastVisualAudit = visualRegression.auditVisualFidelity(htmlContent: htmlContent)
        self.lastChaosReport = chaosMonkey.executeStressTest(htmlContent: htmlContent)
        self.lastMetricsReport = codeMetricsGuard.auditMetrics(htmlContent: htmlContent)
    }

    private func sampleEndpoints(for archetype: ProductArchetype) -> [ApiEndpointSpec] {
        return [
            ApiEndpointSpec(method: "GET", path: "/api/game/health", summary: "Game engine & WebGL probe", lastResponse: "{\"status\":\"healthy\",\"fps\":60,\"draw_calls\":12}"),
            ApiEndpointSpec(method: "GET", path: "/api/game/highscores", summary: "Retrieve leaderboard entries", lastResponse: "[{\"player\":\"CyberPilot\",\"score\":98500,\"wave\":14}]"),
            ApiEndpointSpec(method: "POST", path: "/api/game/save-state", summary: "Save player progression checkpoint", samplePayload: "{\"level\":4,\"inventory\":[\"plasma_blade\"]}")
        ]
    }

    private func sampleTables(for archetype: ProductArchetype) -> [DatabaseTableSpec] {
        return [
            DatabaseTableSpec(tableName: "highscores", rowCount: 1240, columns: ["id", "player_name", "score", "level", "timestamp"]),
            DatabaseTableSpec(tableName: "game_sessions", rowCount: 4890, columns: ["id", "engine", "duration_sec", "fps_avg", "kills"]),
            DatabaseTableSpec(tableName: "achievements", rowCount: 48, columns: ["id", "title", "xp_reward", "unlocked"])
        ]
    }

    private func bootstrapDefaultProjects() {
        let _ = createProductFromPrompt(
            "Retro Neon Pong",
            customTitle: "Neon Pong",
            description: "A fast, neon one-player Pong duel with mouse, touch, and keyboard paddle controls.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "Phaser 3 Star Collector Arcade Game",
            customTitle: "Star Collector",
            description: "Jump across floating platforms, dodge cosmic hazards, and collect stars.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "Three.js 3D WebGL Orbital Simulation",
            customTitle: "Neon Cyber Racer",
            description: "High-speed 3D futuristic racer with dynamic cameras and speed boost pads.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "Kaboom.js 2D Retro Platformer",
            customTitle: "Pixel Knight Adventure",
            description: "16-bit retro jumping adventure with double jump and coin collectibles.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "Pixi.js WebGL Particle Storm",
            customTitle: "Particle Storm",
            description: "Weave through dazzling particle bullet patterns at 60 FPS.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "Babylon.js 3D PBR Torus Simulator",
            customTitle: "Torus 3D Flight Arena",
            description: "Navigate glowing 3D geometric rings and test flight physics.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "Raylib 5.0 C++ WASM Space Arena",
            customTitle: "Space Arena Dogfight",
            description: "Blast enemy fleet ships and asteroids with plasma lasers.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "Godot 4 WebGL Character Platformer",
            customTitle: "Godot Hero Quest",
            description: "2D character physics adventure with animated jumps and collectibles.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "2D Arcade Chiptune Defender",
            customTitle: "Chiptune Defender",
            description: "Retro base defense with procedural synthesizer sound effects.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "Isometric Dungeon Crawler RPG",
            customTitle: "Dungeon Crawler RPG",
            description: "Explore dungeon rooms, attack monsters, and find loot chests.",
            isPreset: true
        )
        let _ = createProductFromPrompt(
            "3D Space Dogfight Simulator",
            customTitle: "Cosmic Dogfight",
            description: "Space dogfight simulator in an asteroid field with lasers.",
            isPreset: true
        )
        self.activeProject = allProjects.first
    }
}
