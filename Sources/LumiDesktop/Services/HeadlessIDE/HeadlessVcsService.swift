import Foundation
import CryptoKit

public struct ShadowCommit: Identifiable, Hashable, Sendable {
    public let id: String
    public let timestamp: Date
    public let message: String
    public let branchName: String
    public let treeHash: String
    public let filesCount: Int
}

/// Shadow Git Version Control System managing non-destructive micro-commits and branch forks in the sandbox.
public final class HeadlessVcsService: @unchecked Sendable {
    public static let shared = HeadlessVcsService()

    private let lock = NSLock()
    private var commitHistory: [ShadowCommit] = []
    private var activeBranch: String = "main"

    private init() {}

    /// Records an atomic shadow micro-commit on file changes.
    public func createShadowCommit(
        message: String,
        branch: String = "main",
        filesCount: Int = 1,
        contentSeed: String = ""
    ) -> ShadowCommit {
        let hash = SHA256.hash(data: Data("\(message)\(Date().timeIntervalSince1970)\(contentSeed)".utf8))
        let hashHex = String(hash.map { String(format: "%02x", $0) }.joined().prefix(12))

        let commit = ShadowCommit(
            id: hashHex,
            timestamp: Date(),
            message: message,
            branchName: branch,
            treeHash: hashHex,
            filesCount: filesCount
        )

        lock.lock()
        commitHistory.append(commit)
        activeBranch = branch
        lock.unlock()

        return commit
    }

    /// Returns the complete commit history.
    public func getCommitHistory() -> [ShadowCommit] {
        lock.lock()
        defer { lock.unlock() }
        return commitHistory
    }

    /// Forks a new experimental branch.
    public func forkBranch(named name: String) {
        lock.lock()
        activeBranch = name
        lock.unlock()
    }
}
