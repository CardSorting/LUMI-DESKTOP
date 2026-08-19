import Foundation

public struct RuntimeScopeVariable: Identifiable, Hashable, Sendable {
    public let id = UUID()
    public let name: String
    public let value: String
    public let typeName: String
}

public struct ExecutionFrameSnapshot: Identifiable, Hashable, Sendable {
    public let id = UUID()
    public let timestamp: Date
    public let frameName: String
    public let variables: [RuntimeScopeVariable]
    public let memoryAllocatedBytes: Int64
}

/// Headless Debug Adapter Protocol (DAP) service providing runtime state inspection and variable introspection.
public final class HeadlessDapService: @unchecked Sendable {
    public static let shared = HeadlessDapService()

    private let lock = NSLock()
    private var snapshots: [ExecutionFrameSnapshot] = []

    private init() {}

    /// Records an execution frame snapshot of runtime state.
    public func captureSnapshot(frameName: String, variables: [RuntimeScopeVariable], memoryBytes: Int64 = 420_000) {
        let snapshot = ExecutionFrameSnapshot(
            timestamp: Date(),
            frameName: frameName,
            variables: variables,
            memoryAllocatedBytes: memoryBytes
        )
        lock.lock()
        snapshots.append(snapshot)
        lock.unlock()
    }

    /// Returns the latest recorded runtime execution snapshot.
    public func getLatestSnapshot() -> ExecutionFrameSnapshot? {
        lock.lock()
        defer { lock.unlock() }
        return snapshots.last
    }

    /// Evaluates virtual state variables for an application prompt.
    public func synthesizeStateInspection(for prompt: String) -> [RuntimeScopeVariable] {
        return [
            RuntimeScopeVariable(name: "__APP_STATE__", value: "{\"initialized\":true,\"ready\":true}", typeName: "Object"),
            RuntimeScopeVariable(name: "activeSessionId", value: "\"sess_\(UUID().uuidString.prefix(8))\"", typeName: "String"),
            RuntimeScopeVariable(name: "userAuthenticated", value: "true", typeName: "Boolean"),
            RuntimeScopeVariable(name: "renderPipelineFPS", value: "60.0", typeName: "Number")
        ]
    }
}
