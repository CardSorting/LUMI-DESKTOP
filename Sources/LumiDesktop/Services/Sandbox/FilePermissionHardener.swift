import Foundation

/// Enforces POSIX 0700 and 0600 restrictive permissions on sandboxed project directories and files.
public final class FilePermissionHardener: Sendable {
    public static let shared = FilePermissionHardener()

    private init() {}

    /// Hardens permissions on a specific file (POSIX 0600: rw-------).
    public func hardenFile(at path: String) {
        var attrs: [FileAttributeKey: Any] = [:]
        attrs[.posixPermissions] = 0o600
        try? FileManager.default.setAttributes(attrs, ofItemAtPath: path)
    }

    /// Hardens permissions on a directory and all sub-elements (POSIX 0700: rwx------).
    public func hardenDirectory(at path: String) {
        var dirAttrs: [FileAttributeKey: Any] = [:]
        dirAttrs[.posixPermissions] = 0o700
        try? FileManager.default.setAttributes(dirAttrs, ofItemAtPath: path)

        let fileManager = FileManager.default
        if let enumerator = fileManager.enumerator(atPath: path) {
            for case let item as String in enumerator {
                let fullPath = (path as NSString).appendingPathComponent(item)
                var isDir: ObjCBool = false
                if fileManager.fileExists(atPath: fullPath, isDirectory: &isDir) {
                    var attrs: [FileAttributeKey: Any] = [:]
                    attrs[.posixPermissions] = isDir.boolValue ? 0o700 : 0o600
                    try? fileManager.setAttributes(attrs, ofItemAtPath: fullPath)
                }
            }
        }
    }
}
