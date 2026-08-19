import Foundation

public struct NetworkTrafficEvent: Identifiable, Hashable, Sendable {
    public let id = UUID()
    public let timestamp: Date
    public let url: String
    public let statusCode: Int
    public let durationMs: Double
    public let isError: Bool
}

public struct ConsoleLogEvent: Identifiable, Hashable, Sendable {
    public let id = UUID()
    public let timestamp: Date
    public let level: String // "LOG", "WARN", "ERROR"
    public let message: String
}

/// Headless browser perception service capturing runtime console logs, network traffic, and DOM diagnostics.
public final class HeadlessBrowserPerceptionService: @unchecked Sendable {
    public static let shared = HeadlessBrowserPerceptionService()

    private let lock = NSLock()
    private var consoleLogs: [ConsoleLogEvent] = []
    private var networkLogs: [NetworkTrafficEvent] = []

    private init() {}

    public func recordConsoleMessage(level: String, message: String) {
        let event = ConsoleLogEvent(timestamp: Date(), level: level.uppercased(), message: message)
        lock.lock()
        consoleLogs.append(event)
        lock.unlock()
    }

    public func recordNetworkRequest(url: String, statusCode: Int, durationMs: Double) {
        let isErr = statusCode >= 400
        let event = NetworkTrafficEvent(timestamp: Date(), url: url, statusCode: statusCode, durationMs: durationMs, isError: isErr)
        lock.lock()
        networkLogs.append(event)
        lock.unlock()
    }

    public func getRecentErrors() -> [String] {
        lock.lock()
        defer { lock.unlock() }
        let logErrors = consoleLogs.filter { $0.level == "ERROR" }.map { "Console Error: \($0.message)" }
        let netErrors = networkLogs.filter { $0.isError }.map { "HTTP \($0.statusCode) on \($0.url)" }
        return logErrors + netErrors
    }

    public func clear() {
        lock.lock()
        consoleLogs.removeAll()
        networkLogs.removeAll()
        lock.unlock()
    }
}
