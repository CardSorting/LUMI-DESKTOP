import Foundation

/// Represents a deterministic $O(1)$ state snapshot captured by LUMI-NEW for frame-perfect time-travel rewind.
public struct EngineSnapshot: Identifiable, Hashable, Codable {
    public let id: String
    public let frameIndex: Int
    public let timestamp: Date
    public let turnIndex: Int
    public var memoryFacts: [String: String]
    public var vfsModifiedPaths: [String]
    public var tokenCount: Int
    public var label: String

    public init(
        id: String = UUID().uuidString,
        frameIndex: Int,
        timestamp: Date = Date(),
        turnIndex: Int,
        memoryFacts: [String: String] = [:],
        vfsModifiedPaths: [String] = [],
        tokenCount: Int = 0,
        label: String = ""
    ) {
        self.id = id
        self.frameIndex = frameIndex
        self.timestamp = timestamp
        self.turnIndex = turnIndex
        self.memoryFacts = memoryFacts
        self.vfsModifiedPaths = vfsModifiedPaths
        self.tokenCount = tokenCount
        self.label = label.isEmpty ? "Frame #\(frameIndex)" : label
    }
}
