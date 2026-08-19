import Foundation
import CryptoKit

public enum ProvenanceOperation: String, Codable {
    case create = "CREATE"
    case update = "UPDATE"
    case delete = "DELETE"
}

public struct ProvenanceEntry: Identifiable, Hashable, Codable {
    public let id: String
    public let timestamp: Date
    public let relativePath: String
    public let operation: ProvenanceOperation
    public let sha256Hex: String
    public let byteSize: Int64
    public let actorRole: String

    public init(
        id: String = UUID().uuidString,
        timestamp: Date = Date(),
        relativePath: String,
        operation: ProvenanceOperation,
        sha256Hex: String,
        byteSize: Int64,
        actorRole: String = "Full-Stack Engineer"
    ) {
        self.id = id
        self.timestamp = timestamp
        self.relativePath = relativePath
        self.operation = operation
        self.sha256Hex = sha256Hex
        self.byteSize = byteSize
        self.actorRole = actorRole
    }
}

/// Append-only cryptographic audit ledger tracking file modifications and SHA-256 signatures.
public final class SandboxProvenanceLedger: @unchecked Sendable {
    public static let shared = SandboxProvenanceLedger()

    private let lock = NSLock()
    private var auditTrail: [ProvenanceEntry] = []

    private init() {}

    /// Computes SHA-256 hash of a string content.
    public func hashContent(_ content: String) -> String {
        let data = Data(content.utf8)
        let digest = SHA256.hash(data: data)
        return digest.map { String(format: "%02x", $0) }.joined()
    }

    /// Records an audit entry in the immutable ledger.
    public func recordEntry(
        relativePath: String,
        operation: ProvenanceOperation,
        content: String,
        actorRole: String = "LUMI Agent"
    ) {
        let hash = hashContent(content)
        let entry = ProvenanceEntry(
            relativePath: relativePath,
            operation: operation,
            sha256Hex: hash,
            byteSize: Int64(content.utf8.count),
            actorRole: actorRole
        )

        lock.lock()
        auditTrail.append(entry)
        lock.unlock()
    }

    /// Returns the complete immutable audit trail.
    public func getAuditTrail() -> [ProvenanceEntry] {
        lock.lock()
        defer { lock.unlock() }
        return auditTrail
    }

    /// Verifies the integrity of a file against the latest recorded hash.
    public func verifyIntegrity(relativePath: String, currentContent: String) -> Bool {
        lock.lock()
        let latest = auditTrail.last(where: { $0.relativePath == relativePath })
        lock.unlock()

        guard let recorded = latest else { return true }
        let currentHash = hashContent(currentContent)
        return recorded.sha256Hex == currentHash
    }
}
