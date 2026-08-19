import Foundation

public enum ProductDifficultyLevel: String, Codable, CaseIterable {
    case beginner = "Beginner-Friendly"
    case intermediate = "Intermediate"
    case advanced = "Pro Architecture"

    public var badgeColorHex: String {
        switch self {
        case .beginner: return "#10a37f"
        case .intermediate: return "#f59e0b"
        case .advanced: return "#8b5cf6"
        }
    }
}

public enum ProductArchetype: String, Codable, CaseIterable {
    // Game Development Frameworks
    case raylibCpp = "Raylib 5.0 & C++ WASM"
    case phaserGame = "Phaser 3 Arcade Game"
    case godotWeb = "Godot 4 WebGL Engine"
    case kaboomGame = "Kaboom.js 2D Retro Game"
    case pixiJs = "Pixi.js 2D WebGL Engine"
    case babylon3d = "Babylon.js 3D PBR Engine"
    case game3d = "Three.js 3D & Physics Simulation"
    case arcade2d = "2D Arcade Game & Synth Audio"

    // Web & Full-Stack Apps
    case fullStackWeb = "Full-Stack Web & SaaS"
    case reactApp = "React 18 & Next.js App"
    case vueApp = "Vue 3 & Nuxt App"

    // Data, AI & Relational DBs
    case pythonDataScience = "Python & Pyodide Data Lab"
    case localAiMl = "Transformers.js Local AI/ML"
    case sqliteDatabase = "SQLite WASM Relational DB"
    case dataDashboard = "Data & BI Analytics Dashboard"

    // Microservices & APIs
    case graphQLApi = "GraphQL & Apollo Microservice"
    case apiService = "REST API & Webhook Service"
    case automationBot = "Automation Bot & Scraper"
    case desktopTool = "Native macOS Desktop App"

    public var systemIcon: String {
        switch self {
        case .raylibCpp: return "gamecontroller.fill"
        case .phaserGame: return "sparkles.tv.fill"
        case .godotWeb: return "cube.transparent.fill"
        case .kaboomGame: return "play.rectangle.on.rectangle.fill"
        case .pixiJs: return "wand.and.stars"
        case .babylon3d: return "cube.fill"
        case .game3d: return "cube.transparent"
        case .arcade2d: return "gamecontroller"
        case .fullStackWeb: return "globe.desk"
        case .reactApp: return "atom"
        case .vueApp: return "v.circle.fill"
        case .pythonDataScience: return "terminal.fill"
        case .localAiMl: return "brain.head.profile"
        case .sqliteDatabase: return "cylinder.split.1x2.fill"
        case .graphQLApi: return "hexagon.fill"
        case .apiService: return "network"
        case .dataDashboard: return "chart.bar.xaxis"
        case .automationBot: return "bolt.horizontal.fill"
        case .desktopTool: return "macwindow"
        }
    }

    public var isGameEngine: Bool {
        switch self {
        case .raylibCpp, .phaserGame, .godotWeb, .kaboomGame, .pixiJs, .babylon3d, .game3d, .arcade2d:
            return true
        default:
            return false
        }
    }

    public var defaultDifficulty: ProductDifficultyLevel {
        switch self {
        case .arcade2d, .kaboomGame, .reactApp:
            return .beginner
        case .phaserGame, .pixiJs, .pythonDataScience, .sqliteDatabase, .vueApp, .fullStackWeb, .dataDashboard:
            return .intermediate
        case .raylibCpp, .godotWeb, .babylon3d, .game3d, .localAiMl, .graphQLApi, .apiService, .automationBot, .desktopTool:
            return .advanced
        }
    }
}

public struct TechStackSpec: Hashable, Codable {
    public var runtimeLanguage: String // "C++ 20 / WASM", "JavaScript / TypeScript", "Python 3.11 (Pyodide WASM)", "SQL"
    public var primaryFramework: String // "Raylib 5.0", "Phaser 3", "Godot 4", "React 18", "Vue 3", "Three.js"
    public var stylingSystem: String // "Tailwind CSS", "Custom WebGL Shaders", "Canvas Renderers"
    public var databaseEngine: String // "SQLite WASM (In-Memory / Export)", "BroccoliDB", "REST Local Mock"
    public var wasmModules: [String] // ["raylib.wasm", "pyodide.asm.wasm", "sql-wasm.wasm", "ort-wasm.wasm"]
    public var difficulty: ProductDifficultyLevel

    public init(
        runtimeLanguage: String = "JavaScript / TypeScript (ESM)",
        primaryFramework: String = "React 18 + Tailwind",
        stylingSystem: String = "Tailwind CSS v3",
        databaseEngine: String = "SQLite WASM",
        wasmModules: [String] = [],
        difficulty: ProductDifficultyLevel = .beginner
    ) {
        self.runtimeLanguage = runtimeLanguage
        self.primaryFramework = primaryFramework
        self.stylingSystem = stylingSystem
        self.databaseEngine = databaseEngine
        self.wasmModules = wasmModules
        self.difficulty = difficulty
    }
}

public enum DevicePreviewFrame: String, Codable, CaseIterable {
    case desktop = "Desktop (100%)"
    case tablet = "iPad (768px)"
    case mobile = "iPhone (375px)"
    case fullscreen = "Fullscreen"

    public var icon: String {
        switch self {
        case .desktop: return "macbook"
        case .tablet: return "ipad"
        case .mobile: return "iphone"
        case .fullscreen: return "arrow.up.left.and.arrow.down.right"
        }
    }
}

public struct ApiEndpointSpec: Identifiable, Hashable, Codable {
    public let id: String
    public let method: String // GET, POST, PUT, DELETE
    public let path: String
    public let summary: String
    public var samplePayload: String?
    public var lastResponse: String?

    public init(id: String = UUID().uuidString, method: String, path: String, summary: String, samplePayload: String? = nil, lastResponse: String? = nil) {
        self.id = id
        self.method = method
        self.path = path
        self.summary = summary
        self.samplePayload = samplePayload
        self.lastResponse = lastResponse
    }
}

public struct DatabaseTableSpec: Identifiable, Hashable, Codable {
    public let id: String
    public let tableName: String
    public let rowCount: Int
    public let columns: [String]
    public let sampleRows: [[String: String]]

    public init(id: String = UUID().uuidString, tableName: String, rowCount: Int, columns: [String], sampleRows: [[String: String]] = []) {
        self.id = id
        self.tableName = tableName
        self.rowCount = rowCount
        self.columns = columns
        self.sampleRows = sampleRows
    }
}

/// Represents a software product project generated and hosted in the headless sandbox.
public struct ProductProject: Identifiable, Hashable, Codable {
    public let id: String
    public var name: String
    public var slug: String
    public var archetype: ProductArchetype
    public var techStack: TechStackSpec
    public var sandboxDirectory: String
    public var localServerPort: Int
    public var localServerUrl: String
    public var lanServerUrl: String
    public var deviceFrame: DevicePreviewFrame
    public var endpoints: [ApiEndpointSpec]
    public var databaseTables: [DatabaseTableSpec]
    public var currentVersion: Int
    public var isServerRunning: Bool
    public var createdAt: Date
    public var updatedAt: Date

    public init(
        id: String = UUID().uuidString,
        name: String,
        slug: String,
        archetype: ProductArchetype = .fullStackWeb,
        techStack: TechStackSpec? = nil,
        sandboxDirectory: String = "",
        localServerPort: Int = 39201,
        localServerUrl: String = "http://localhost:39201",
        lanServerUrl: String = "",
        deviceFrame: DevicePreviewFrame = .desktop,
        endpoints: [ApiEndpointSpec] = [],
        databaseTables: [DatabaseTableSpec] = [],
        currentVersion: Int = 1,
        isServerRunning: Bool = true,
        createdAt: Date = Date(),
        updatedAt: Date = Date()
    ) {
        self.id = id
        self.name = name
        self.slug = slug
        self.archetype = archetype
        self.techStack = techStack ?? TechStackSpec(difficulty: archetype.defaultDifficulty)
        self.sandboxDirectory = sandboxDirectory
        self.localServerPort = localServerPort
        self.localServerUrl = localServerUrl
        self.lanServerUrl = lanServerUrl
        self.deviceFrame = deviceFrame
        self.endpoints = endpoints
        self.databaseTables = databaseTables
        self.currentVersion = currentVersion
        self.isServerRunning = isServerRunning
        self.createdAt = createdAt
        self.updatedAt = updatedAt
    }
}
