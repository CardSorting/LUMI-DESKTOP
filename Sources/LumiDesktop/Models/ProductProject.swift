import Foundation

public enum ProductDifficultyLevel: String, Codable, CaseIterable {
    case beginner = "Casual / Arcade"
    case intermediate = "Midcore / Physics"
    case advanced = "Hardcore / 3D & WASM"

    public var badgeColorHex: String {
        switch self {
        case .beginner: return "#10a37f"
        case .intermediate: return "#f59e0b"
        case .advanced: return "#8b5cf6"
        }
    }
}

/// Sovereign Game Archetypes supported by LUMI AI Game Studio.
public enum ProductArchetype: String, Codable, CaseIterable {
    case phaserGame = "Phaser 3 Arcade Game"
    case game3d = "Three.js 3D & Physics Simulation"
    case kaboomGame = "Kaboom.js 2D Retro Pixel Game"
    case pixiJs = "Pixi.js 2D WebGL Engine"
    case babylon3d = "Babylon.js 3D PBR Engine"
    case raylibCpp = "Raylib 5.0 & C++ WASM"
    case godotWeb = "Godot 4 WebGL Engine"
    case arcade2d = "2D Arcade & WebAudio Synth"
    case isometricRpg = "2D Isometric RPG Engine"
    case spaceCombat3d = "3D Space Dogfight Simulator"

    public var systemIcon: String {
        switch self {
        case .phaserGame: return "sparkles.tv.fill"
        case .game3d: return "cube.transparent"
        case .kaboomGame: return "play.rectangle.on.rectangle.fill"
        case .pixiJs: return "wand.and.stars"
        case .babylon3d: return "cube.fill"
        case .raylibCpp: return "gamecontroller.fill"
        case .godotWeb: return "cube.transparent.fill"
        case .arcade2d: return "gamecontroller"
        case .isometricRpg: return "shield.lefthalf.filled"
        case .spaceCombat3d: return "airplane"
        }
    }

    public var isGameEngine: Bool {
        return true
    }

    public var gameGenre: String {
        switch self {
        case .phaserGame: return "2D Action Platformer"
        case .game3d: return "3D Interactive Simulation"
        case .kaboomGame: return "Retro 16-Bit Arcade"
        case .pixiJs: return "High-FPS Bullet Hell"
        case .babylon3d: return "3D PBR Arena"
        case .raylibCpp: return "C++ WASM Native Game"
        case .godotWeb: return "Godot 4 WebGL Node Graph"
        case .arcade2d: return "Chiptune Audio Defender"
        case .isometricRpg: return "Isometric Dungeon Crawler"
        case .spaceCombat3d: return "3D Space Combat Dogfight"
        }
    }

    public var recommendedEngine: String {
        switch self {
        case .phaserGame: return "Phaser 3.60"
        case .game3d: return "Three.js r128"
        case .kaboomGame: return "Kaboom.js v3000"
        case .pixiJs: return "Pixi.js v7.3"
        case .babylon3d: return "Babylon.js 6.0"
        case .raylibCpp: return "Raylib 5.0 (C++)"
        case .godotWeb: return "Godot 4.2 Web"
        case .arcade2d: return "Canvas2D + WebAudio"
        case .isometricRpg: return "Isometric Canvas Engine"
        case .spaceCombat3d: return "Three.js Dogfight Engine"
        }
    }

    public var defaultDifficulty: ProductDifficultyLevel {
        switch self {
        case .arcade2d, .kaboomGame:
            return .beginner
        case .phaserGame, .pixiJs, .isometricRpg:
            return .intermediate
        case .raylibCpp, .godotWeb, .babylon3d, .game3d, .spaceCombat3d:
            return .advanced
        }
    }

    public var targetFps: Int {
        return 60
    }
}

public struct TechStackSpec: Hashable, Codable {
    public var runtimeLanguage: String // "JavaScript / TypeScript", "C++ 20 / WASM", "GDScript / WASM"
    public var primaryFramework: String // "Phaser 3", "Three.js", "Kaboom.js", "Raylib 5.0", "Godot 4"
    public var stylingSystem: String // "Custom WebGL Shaders & Canvas", "GLSL Shaders"
    public var databaseEngine: String // "Local Highscores State", "BroccoliDB Highscores"
    public var wasmModules: [String] // ["raylib_app.wasm", "godot.wasm"]
    public var difficulty: ProductDifficultyLevel

    public init(
        runtimeLanguage: String = "JavaScript / WebGL (ESM)",
        primaryFramework: String = "Phaser 3.60 Arcade Physics",
        stylingSystem: String = "Custom WebGL Shaders & Canvas",
        databaseEngine: String = "Local Highscores State Store",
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
    case fullscreen = "Fullscreen"
    case desktop = "Arcade Cabinet (Desktop)"
    case tablet = "iPad (768px)"
    case mobile = "iPhone (375px)"

    public var icon: String {
        switch self {
        case .fullscreen: return "arrow.up.left.and.arrow.down.right"
        case .desktop: return "macbook"
        case .tablet: return "ipad"
        case .mobile: return "iphone"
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

/// Represents a game project generated and hosted in the headless sandbox.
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
    public var targetFps: Int
    public var gameplayDescription: String
    public var isPreset: Bool
    public var createdAt: Date
    public var updatedAt: Date

    public init(
        id: String = UUID().uuidString,
        name: String,
        slug: String,
        archetype: ProductArchetype = .phaserGame,
        techStack: TechStackSpec? = nil,
        sandboxDirectory: String = "",
        localServerPort: Int = 39201,
        localServerUrl: String = "http://localhost:39201",
        lanServerUrl: String = "",
        deviceFrame: DevicePreviewFrame = .fullscreen,
        endpoints: [ApiEndpointSpec] = [],
        databaseTables: [DatabaseTableSpec] = [],
        currentVersion: Int = 1,
        isServerRunning: Bool = true,
        targetFps: Int = 60,
        gameplayDescription: String = "",
        isPreset: Bool = false,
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
        self.targetFps = targetFps
        self.gameplayDescription = gameplayDescription.isEmpty ? archetype.gameGenre : gameplayDescription
        self.isPreset = isPreset
        self.createdAt = createdAt
        self.updatedAt = updatedAt
    }
}
