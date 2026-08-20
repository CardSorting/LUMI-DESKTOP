import Foundation

/// Enforces robust POSIX 0755/0644 permissions and strips restrictive macOS quarantine flags on sandboxed project directories and files so WebKit, browsers, and the local web server have unrestricted read/write access.
public final class FilePermissionHardener: Sendable {
    public static let shared = FilePermissionHardener()

    private init() {}

    /// Sets permissions on a specific file (POSIX 0644: rw-r--r--) and removes any macOS quarantine.
    public func hardenFile(at path: String) {
        var attrs: [FileAttributeKey: Any] = [:]
        attrs[.posixPermissions] = 0o644
        try? FileManager.default.setAttributes(attrs, ofItemAtPath: path)

        // Remove quarantine attribute if present
        #if os(macOS)
        removexattr(path, "com.apple.quarantine", 0)
        #endif
    }

    /// Sets permissions on a directory and all sub-elements (POSIX 0755: rwxr-xr-x).
    public func hardenDirectory(at path: String) {
        var dirAttrs: [FileAttributeKey: Any] = [:]
        dirAttrs[.posixPermissions] = 0o755
        try? FileManager.default.setAttributes(dirAttrs, ofItemAtPath: path)

        #if os(macOS)
        removexattr(path, "com.apple.quarantine", 0)
        #endif

        let fileManager = FileManager.default
        if let enumerator = fileManager.enumerator(atPath: path) {
            for case let item as String in enumerator {
                let fullPath = (path as NSString).appendingPathComponent(item)
                var isDir: ObjCBool = false
                if fileManager.fileExists(atPath: fullPath, isDirectory: &isDir) {
                    var attrs: [FileAttributeKey: Any] = [:]
                    attrs[.posixPermissions] = isDir.boolValue ? 0o755 : 0o644
                    try? fileManager.setAttributes(attrs, ofItemAtPath: fullPath)

                    #if os(macOS)
                    removexattr(fullPath, "com.apple.quarantine", 0)
                    #endif
                }
            }
        }
    }
}
