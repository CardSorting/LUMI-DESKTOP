import Foundation

public enum DiskQuotaError: LocalizedError {
    case maxProjectSizeExceeded(currentBytes: Int64, maxBytes: Int64)
    case maxSingleFileSizeExceeded(fileBytes: Int64, maxBytes: Int64)
    case maxFileCountExceeded(currentCount: Int, maxCount: Int)

    public var errorDescription: String? {
        switch self {
        case .maxProjectSizeExceeded(let curr, let max):
            return "Disk quota exceeded: Sandbox size (\(curr / (1024 * 1024))MB) exceeds \(max / (1024 * 1024))MB limit"
        case .maxSingleFileSizeExceeded(let curr, let max):
            return "File size quota exceeded: File size (\(curr / (1024 * 1024))MB) exceeds \(max / (1024 * 1024))MB ceiling"
        case .maxFileCountExceeded(let curr, let max):
            return "File count quota exceeded: Sandbox contains \(curr) files, exceeding \(max) limit"
        }
    }
}

/// Enforces disk storage limits and file size ceilings for sandboxed projects.
public final class SandboxDiskQuotaManager: Sendable {
    public static let shared = SandboxDiskQuotaManager()

    public let maxProjectSizeBytes: Int64 = 500 * 1024 * 1024 // 500 MB
    public let maxSingleFileSizeBytes: Int64 = 25 * 1024 * 1024 // 25 MB
    public let maxFileCount: Int = 10_000

    private init() {}

    /// Checks if a file write will stay within disk quotas.
    public func validateWrite(contentBytes: Int64, targetDirectory: String) throws {
        if contentBytes > maxSingleFileSizeBytes {
            throw DiskQuotaError.maxSingleFileSizeExceeded(fileBytes: contentBytes, maxBytes: maxSingleFileSizeBytes)
        }

        let (totalSize, fileCount) = computeDirectoryUsage(targetDirectory)
        if totalSize + contentBytes > maxProjectSizeBytes {
            throw DiskQuotaError.maxProjectSizeExceeded(currentBytes: totalSize + contentBytes, maxBytes: maxProjectSizeBytes)
        }
        if fileCount >= maxFileCount {
            throw DiskQuotaError.maxFileCountExceeded(currentCount: fileCount, maxCount: maxFileCount)
        }
    }

    /// Computes total size in bytes and file count of a directory.
    public func computeDirectoryUsage(_ directoryPath: String) -> (totalSizeBytes: Int64, fileCount: Int) {
        let fileManager = FileManager.default
        guard let enumerator = fileManager.enumerator(atPath: directoryPath) else {
            return (0, 0)
        }

        var totalSize: Int64 = 0
        var count = 0

        for case let file as String in enumerator {
            let fullPath = (directoryPath as NSString).appendingPathComponent(file)
            if let attrs = try? fileManager.attributesOfItem(atPath: fullPath),
               let size = attrs[.size] as? Int64 {
                totalSize += size
                count += 1
            }
        }

        return (totalSize, count)
    }
}
