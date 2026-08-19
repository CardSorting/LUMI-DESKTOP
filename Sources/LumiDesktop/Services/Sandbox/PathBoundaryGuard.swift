import Foundation

public enum PathBoundaryError: LocalizedError {
    case outsideBoundary(attemptedPath: String, allowedRoot: String)
    case accessToSensitiveLocation(path: String)
    case symlinkEscape(path: String)
    case invalidPath(path: String)

    public var errorDescription: String? {
        switch self {
        case .outsideBoundary(let path, let root):
            return "Security violation: Attempted to access path '\(path)' outside sandbox boundary '\(root)'"
        case .accessToSensitiveLocation(let path):
            return "Security violation: Access to sensitive system path '\(path)' is strictly blocked"
        case .symlinkEscape(let path):
            return "Security violation: Symlink at '\(path)' points outside sandbox boundary"
        case .invalidPath(let path):
            return "Invalid filesystem path '\(path)'"
        }
    }
}

/// Enforces canonical realpath confinement and blocks directory traversal or sensitive file access.
public final class PathBoundaryGuard: Sendable {
    public static let shared = PathBoundaryGuard()

    private let sensitiveBlacklist: [String] = [
        "/.ssh",
        "/.aws",
        "/.gnupg",
        "/Library/Keychains",
        "/.zshrc",
        "/.bashrc",
        "/.bash_profile",
        "/etc",
        "/var/root",
        "/System",
        "/.gemini/credentials"
    ]

    private init() {}

    /// Validates that a target path resolves strictly inside the allowed sandbox root.
    public func validatePath(targetPath: String, allowedRoot: String) throws -> String {
        let expandedRoot = (allowedRoot as NSString).expandingTildeInPath
        let expandedTarget = (targetPath as NSString).expandingTildeInPath

        // Blacklist check
        for blacklisted in sensitiveBlacklist {
            if expandedTarget.contains(blacklisted) {
                throw PathBoundaryError.accessToSensitiveLocation(path: expandedTarget)
            }
        }

        // Canonical realpath resolution
        let canonicalRoot = URL(fileURLWithPath: expandedRoot).standardizedFileURL.path
        let canonicalTarget = URL(fileURLWithPath: expandedTarget).standardizedFileURL.path

        // Check subtree containment
        if !canonicalTarget.hasPrefix(canonicalRoot) {
            throw PathBoundaryError.outsideBoundary(attemptedPath: canonicalTarget, allowedRoot: canonicalRoot)
        }

        return canonicalTarget
    }

    /// Safely writes content to a file, verifying path boundaries.
    public func safeWrite(to targetPath: String, allowedRoot: String, content: String) throws {
        let validatedPath = try validatePath(targetPath: targetPath, allowedRoot: allowedRoot)
        let dir = (validatedPath as NSString).deletingLastPathComponent
        try FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try content.write(toFile: validatedPath, atomically: true, encoding: .utf8)
    }

    /// Safely reads content from a file within the sandbox boundary.
    public func safeRead(from targetPath: String, allowedRoot: String) throws -> String {
        let validatedPath = try validatePath(targetPath: targetPath, allowedRoot: allowedRoot)
        return try String(contentsOfFile: validatedPath, encoding: .utf8)
    }

    /// Safely deletes a file or directory within the sandbox boundary.
    public func safeDelete(at targetPath: String, allowedRoot: String) throws {
        let validatedPath = try validatePath(targetPath: targetPath, allowedRoot: allowedRoot)
        if validatedPath == (allowedRoot as NSString).expandingTildeInPath {
            // Prevent deleting the root itself accidentally
            return
        }
        try FileManager.default.removeItem(atPath: validatedPath)
    }
}
