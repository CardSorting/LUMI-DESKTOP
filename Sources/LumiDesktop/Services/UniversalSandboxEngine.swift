import Foundation
import SwiftUI
import Network

/// Universal Polyglot Sandbox Engine managing game engine synthesis, multi-runtime execution, and zero-trust security isolation.
@MainActor
public final class UniversalSandboxEngine: ObservableObject {
    public static let shared = UniversalSandboxEngine()

    @Published public var activeProject: ProductProject? = nil
    @Published public var allProjects: [ProductProject] = []
    @Published public var isGenerating: Bool = false
    @Published public var statusMessage: String = "Universal Polyglot & Game Engine Foundry Active"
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

    /// Selects an existing project as the active project.
    public func selectProject(id: String) {
        if let proj = allProjects.first(where: { $0.id == id }) {
            self.activeProject = proj
            self.statusMessage = "Active: \(proj.name) [\(proj.techStack.primaryFramework)]"
        }
    }

    /// Deletes a project from the collection and removes files from disk.
    public func deleteProject(id: String) {
        guard let index = allProjects.firstIndex(where: { $0.id == id }) else { return }
        let proj = allProjects[index]
        allProjects.remove(at: index)

        try? FileManager.default.removeItem(atPath: proj.sandboxDirectory)

        if activeProject?.id == id {
            self.activeProject = allProjects.first
        }
        self.statusMessage = "Removed project \(proj.name)"
    }

    /// Automatically detects product archetype, resolves polyglot runtime, enforces security filters, and executes in the sandbox.
    public func createProductFromPrompt(_ prompt: String) -> ProductProject {
        let trimmed = prompt.trimmingCharacters(in: .whitespacesAndNewlines)
        let archetype = detectArchetype(from: trimmed)
        let runtimeConfig = runtimeRegistry.resolveRuntime(for: trimmed, archetype: archetype)

        let slug = trimmed.prefix(20).lowercased()
            .replacingOccurrences(of: "[^a-z0-9]", with: "-", options: .regularExpression)
            .trimmingCharacters(in: CharacterSet(charactersIn: "-"))
        let finalSlug = slug.isEmpty ? "lumi-app-\(Int.random(in: 100...999))" : slug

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
            stylingSystem: archetype.isGameEngine ? "Custom WebGL Shaders & Canvas" : "Tailwind CSS v3",
            databaseEngine: archetype == .sqliteDatabase ? "SQLite 3.42 WASM" : "In-Memory State Store",
            wasmModules: runtimeConfig.wasmDependencies
        )

        // Plan database migrations
        let migrationPlans = dbMigrator.planSchema(for: trimmed)
        let dynamicTables = migrationPlans.map { plan in
            DatabaseTableSpec(
                tableName: plan.tableName,
                rowCount: plan.seedRowCount,
                columns: ["id", "title", "status", "created_at"]
            )
        }

        let project = ProductProject(
            name: trimmed.components(separatedBy: .punctuationCharacters).first ?? "Autonomous Product",
            slug: finalSlug,
            archetype: archetype,
            techStack: techStack,
            sandboxDirectory: projectDir,
            localServerPort: port,
            localServerUrl: "http://localhost:\(port)",
            lanServerUrl: lanUrl,
            deviceFrame: archetype.isGameEngine ? .fullscreen : .desktop,
            endpoints: sampleEndpoints(for: archetype),
            databaseTables: dynamicTables.isEmpty ? sampleTables(for: archetype) : dynamicTables
        )

        // Synthesize tailored polyglot code directly into the hardened sandbox
        scaffoldProjectFiles(project: project, prompt: trimmed)

        // Run automated verification test suite
        let report = testRunner.runVerificationSuite(projectDirectory: projectDir)
        self.lastTestReport = report

        // Create Shadow Git Commit
        let _ = vcsService.createShadowCommit(
            message: "Universal polyglot scaffold: \(project.name) [\(techStack.primaryFramework)]",
            branch: "main",
            filesCount: 3,
            contentSeed: trimmed
        )

        // Capture DAP snapshot
        let vars = dapService.synthesizeStateInspection(for: trimmed)
        dapService.captureSnapshot(frameName: "DOMContentLoaded", variables: vars)

        self.activeProject = project
        self.allProjects.insert(project, at: 0)
        self.statusMessage = "Scaffolded \(archetype.rawValue) · \(techStack.primaryFramework) · \(report.passedTests)/\(report.totalTests) Tests Passed"

        return project
    }

    /// Self-heals code when WebKit reports an error.
    public func handleRuntimeError(_ errorText: String) {
        guard let project = activeProject else { return }
        statusMessage = "Self-healing runtime anomaly across polyglot pipeline..."

        // Auto-patch in background with LSP verification
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.0) {
            self.scaffoldProjectFiles(project: project, prompt: "Repair: \(errorText)")
            let report = self.testRunner.runVerificationSuite(projectDirectory: project.sandboxDirectory)
            self.lastTestReport = report

            let _ = self.vcsService.createShadowCommit(
                message: "Auto-healed polyglot anomaly: \(errorText.prefix(30))",
                branch: "main",
                filesCount: 1,
                contentSeed: errorText
            )

            self.statusMessage = "Hot-reloaded repaired state · \(report.passedTests)/\(report.totalTests) Tests Passing"
        }
    }

    private func detectArchetype(from text: String) -> ProductArchetype {
        let lower = text.lowercased()
        if lower.contains("raylib") || lower.contains("c++") {
            return .raylibCpp
        } else if lower.contains("phaser") {
            return .phaserGame
        } else if lower.contains("kaboom") {
            return .kaboomGame
        } else if lower.contains("pixi") {
            return .pixiJs
        } else if lower.contains("babylon") {
            return .babylon3d
        } else if lower.contains("python") || lower.contains("pandas") || lower.contains("numpy") || lower.contains("dataframe") {
            return .pythonDataScience
        } else if lower.contains("vue") || lower.contains("nuxt") {
            return .vueApp
        } else if lower.contains("react") || lower.contains("jsx") || lower.contains("next") {
            return .reactApp
        } else if lower.contains("ai") || lower.contains("embedding") || lower.contains("transformer") || lower.contains("sentiment") {
            return .localAiMl
        } else if lower.contains("sql") || lower.contains("sqlite") || lower.contains("table") || lower.contains("relational") {
            return .sqliteDatabase
        } else if lower.contains("3d") || lower.contains("three") || lower.contains("solar") || lower.contains("simulation") || lower.contains("mesh") {
            return .game3d
        } else if lower.contains("arcade") || lower.contains("defender") || lower.contains("flappy") || lower.contains("game") {
            return .arcade2d
        } else if lower.contains("graphql") || lower.contains("apollo") || lower.contains("schema") {
            return .graphQLApi
        } else if lower.contains("dashboard") || lower.contains("analytics") || lower.contains("chart") || lower.contains("bi") {
            return .dataDashboard
        } else if lower.contains("bot") || lower.contains("scraper") || lower.contains("cron") || lower.contains("automation") {
            return .automationBot
        } else if lower.contains("desktop") || lower.contains("menubar") || lower.contains("macos tool") {
            return .desktopTool
        } else {
            return .reactApp
        }
    }

    private func scaffoldProjectFiles(project: ProductProject, prompt: String) {
        let indexPath = "\(project.sandboxDirectory)/index.html"
        var htmlContent = codeSynthesizer.synthesizeProductCode(project: project, prompt: prompt)

        // 1. Headless Package Manager: Resolve & inject CDN libraries
        let packages = packageManager.resolveDependencies(for: prompt, htmlContent: htmlContent)
        htmlContent = packageManager.injectDependencies(into: htmlContent, packages: packages)

        // 2. Inject WebAudio, i18n, and Virtual Mock API scripts
        let audioScript = assetSynthesizer.generateWebAudioSoundScript()
        let i18nScript = localizationService.generateLocalizationScript()
        let virtualApiScript = apiVirtualizer.generateMockServiceWorkerScript()
        if let bodyRange = htmlContent.range(of: "</body>") {
            htmlContent.insert(contentsOf: "\n\(audioScript)\n\(i18nScript)\n\(virtualApiScript)\n", at: bodyRange.lowerBound)
        }

        // 3. Static AST Pre-Flight Security Scan
        do {
            try securityScanner.validateOrThrow(htmlContent)
        } catch {
            print("⚠️ Pre-Flight Static Security Scanner blocked content: \(error.localizedDescription)")
            return
        }

        // 4. Disk Quota Enforcement
        do {
            try quotaManager.validateWrite(contentBytes: Int64(htmlContent.utf8.count), targetDirectory: project.sandboxDirectory)
        } catch {
            print("⚠️ Disk Quota exceeded: \(error.localizedDescription)")
            return
        }

        // 5. Path Boundary Guard, Provenance SHA-256 Ledger & POSIX Permission Lockdown
        do {
            try pathGuard.safeWrite(to: indexPath, allowedRoot: project.sandboxDirectory, content: htmlContent)
            permissionHardener.hardenFile(at: indexPath)
            provenanceLedger.recordEntry(
                relativePath: "index.html",
                operation: .create,
                content: htmlContent,
                actorRole: "Universal Polyglot & Game Synthesizer"
            )
        } catch {
            print("⚠️ Path Boundary Guard alert: \(error.localizedDescription)")
        }

        // 6. Generate PWA manifest & service worker
        let manifestPath = "\(project.sandboxDirectory)/manifest.json"
        let manifestContent = pwaGenerator.generateManifestJson(appName: project.name, slug: project.slug)
        try? pathGuard.safeWrite(to: manifestPath, allowedRoot: project.sandboxDirectory, content: manifestContent)

        let swPath = "\(project.sandboxDirectory)/sw.js"
        let swContent = pwaGenerator.generateServiceWorkerScript()
        try? pathGuard.safeWrite(to: swPath, allowedRoot: project.sandboxDirectory, content: swContent)

        // 7. Headless LSP Diagnostics Scan
        let _ = lspService.getDiagnostics(in: project.sandboxDirectory)

        // 8. Profile Web Vitals, Visual Regression & Code Metrics
        self.lastPerformanceReport = profiler.profileProduct(htmlContent: htmlContent)
        self.lastVisualAudit = visualRegression.auditVisualFidelity(htmlContent: htmlContent)
        self.lastChaosReport = chaosMonkey.executeStressTest(htmlContent: htmlContent)
        self.lastMetricsReport = codeMetricsGuard.auditMetrics(htmlContent: htmlContent)
    }

    private func sampleEndpoints(for archetype: ProductArchetype) -> [ApiEndpointSpec] {
        return [
            ApiEndpointSpec(method: "GET", path: "/api/health", summary: "Polyglot & Game WASM health probe", lastResponse: "{\"status\":\"healthy\",\"runtime\":\"WASM\",\"fps\":60}"),
            ApiEndpointSpec(method: "GET", path: "/api/query", summary: "Query relational database entities", lastResponse: "[{\"id\":\"rec_1\",\"name\":\"Production Engine\"}]"),
            ApiEndpointSpec(method: "POST", path: "/api/mutate", summary: "Execute mutation with schema validation", samplePayload: "{\"action\":\"sync\",\"payload\":{}}")
        ]
    }

    private func sampleTables(for archetype: ProductArchetype) -> [DatabaseTableSpec] {
        return [
            DatabaseTableSpec(tableName: "highscores", rowCount: 520, columns: ["id", "player_name", "score", "level", "timestamp"]),
            DatabaseTableSpec(tableName: "users", rowCount: 1420, columns: ["id", "email", "tier", "created_at"]),
            DatabaseTableSpec(tableName: "game_sessions", rowCount: 4890, columns: ["id", "engine", "duration_sec", "fps_avg"])
        ]
    }

    private func bootstrapDefaultProjects() {
        let _ = createProductFromPrompt("Raylib 5.0 C++ WASM Space Arena")
        let _ = createProductFromPrompt("Phaser 3 Star Collector Arcade Game")
        let _ = createProductFromPrompt("Kaboom.js 2D Retro Platformer")
        let _ = createProductFromPrompt("Pixi.js WebGL Particle Storm")
        let _ = createProductFromPrompt("Babylon.js 3D PBR Torus Simulator")
        let _ = createProductFromPrompt("React 18 Micro-SaaS Platform")
        let _ = createProductFromPrompt("Python 3 & Pandas Scientific Data Lab")
        let _ = createProductFromPrompt("Three.js 3D WebGL Orbital Simulation")
        let _ = createProductFromPrompt("SQLite WASM Relational Database Explorer")
        let _ = createProductFromPrompt("Transformers.js Local AI Neural Lab")
        let _ = createProductFromPrompt("GraphQL & Apollo Endpoint Studio")
        self.activeProject = allProjects.first
    }
}
