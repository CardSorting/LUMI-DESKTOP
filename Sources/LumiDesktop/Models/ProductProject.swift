import Foundation

public enum ProductArchetype: String, Codable, CaseIterable {
    case fullStackWeb = "Full-Stack Web & SaaS"
    case game = "2D/3D Game & Simulation"
    case apiService = "REST API & Microservice"
    case dataDashboard = "Data & BI Analytics Dashboard"
    case automationBot = "Automation Bot & Scraper"
    case desktopTool = "Native macOS Desktop App"

    public var systemIcon: String {
        switch self {
        case .fullStackWeb: return "globe.desk"
        case .game: return "gamecontroller.fill"
        case .apiService: return "network"
        case .dataDashboard: return "chart.bar.xaxis"
        case .automationBot: return "bolt.horizontal.fill"
        case .desktopTool: return "macwindow"
        }
    }
}

public enum DevicePreviewFrame: String, Codable, CaseIterable {
    case desktop = "Desktop (100%)"
    case tablet = "iPad (768px)"
    case mobile = "iPhone (375px)"
    case fullscreen = "Fullscreen"

    public var icon: String {
        switch self {
        case .desktop: return "display"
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
        self.sandboxDirectory = sandboxDirectory.isEmpty ? NSString(string: "~/LumiSandbox/\(slug)").expandingTildeInPath : sandboxDirectory
        self.localServerPort = localServerPort
        self.localServerUrl = localServerUrl
        self.lanServerUrl = lanServerUrl.isEmpty ? localServerUrl : lanServerUrl
        self.deviceFrame = deviceFrame
        self.endpoints = endpoints
        self.databaseTables = databaseTables
        self.currentVersion = currentVersion
        self.isServerRunning = isServerRunning
        self.createdAt = createdAt
        self.updatedAt = updatedAt
    }
}
