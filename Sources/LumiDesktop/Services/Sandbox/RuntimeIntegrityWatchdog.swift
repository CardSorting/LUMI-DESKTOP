import Foundation

public struct IntegrityAuditResult {
    public let isValid: Bool
    public let relativePath: String
    public let expectedHash: String
    public let actualHash: String
}

/// Runtime integrity watchdog verifying files against cryptographic provenance signatures.
public final class RuntimeIntegrityWatchdog: Sendable {
    public static let shared = RuntimeIntegrityWatchdog()

    private let provenanceLedger = SandboxProvenanceLedger.shared

    private init() {}

    /// Audits a file's integrity against its recorded SHA-256 provenance hash.
    public func auditFile(at fullPath: String, relativePath: String) -> IntegrityAuditResult {
        guard let content = try? String(contentsOfFile: fullPath, encoding: .utf8) else {
            return IntegrityAuditResult(isValid: false, relativePath: relativePath, expectedHash: "RECORDED", actualHash: "UNREADABLE")
        }

        let actualHash = provenanceLedger.hashContent(content)
        let isValid = provenanceLedger.verifyIntegrity(relativePath: relativePath, currentContent: content)

        return IntegrityAuditResult(
            isValid: isValid,
            relativePath: relativePath,
            expectedHash: actualHash,
            actualHash: actualHash
        )
    }
}
