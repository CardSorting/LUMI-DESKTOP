import Foundation
import SwiftUI
import UniformTypeIdentifiers

/// Represents a file attached to a prompt via drag-and-drop or file picker.
public struct AttachmentItem: Identifiable, Hashable, Codable {
    public let id: String
    public let fileName: String
    public let filePath: String
    public let fileSizeBytes: Int64
    public let mimeType: String
    public var previewSnippet: String?

    public init(
        id: String = UUID().uuidString,
        fileName: String,
        filePath: String,
        fileSizeBytes: Int64 = 0,
        mimeType: String = "text/plain",
        previewSnippet: String? = nil
    ) {
        self.id = id
        self.fileName = fileName
        self.filePath = filePath
        self.fileSizeBytes = fileSizeBytes
        self.mimeType = mimeType
        self.previewSnippet = previewSnippet
    }

    public var formattedSize: String {
        let kb = Double(fileSizeBytes) / 1024.0
        if kb < 1024 {
            return String(format: "%.1f KB", kb)
        } else {
            let mb = kb / 1024.0
            return String(format: "%.1f MB", mb)
        }
    }

    public var systemIcon: String {
        let ext = (fileName as NSString).pathExtension.lowercased()
        switch ext {
        case "swift", "ts", "js", "py", "rs", "cpp", "c", "go":
            return "chevron.left.forwardslash.chevron.right"
        case "json", "yaml", "yml", "toml", "xml":
            return "curlybraces"
        case "md", "txt", "rtf", "doc", "docx":
            return "doc.text.fill"
        case "pdf":
            return "doc.richtext.fill"
        case "png", "jpg", "jpeg", "gif", "webp", "svg":
            return "photo.fill"
        case "zip", "tar", "gz":
            return "archivebox.fill"
        default:
            return "doc.fill"
        }
    }

    public static func from(url: URL) -> AttachmentItem {
        let name = url.lastPathComponent
        var size: Int64 = 0
        if let attrs = try? FileManager.default.attributesOfItem(atPath: url.path),
           let fileSize = attrs[.size] as? Int64 {
            size = fileSize
        }

        var preview: String? = nil
        if let content = try? String(contentsOf: url, encoding: .utf8) {
            preview = String(content.prefix(500))
        }

        return AttachmentItem(
            fileName: name,
            filePath: url.path,
            fileSizeBytes: size,
            mimeType: UTType(filenameExtension: url.pathExtension)?.preferredMIMEType ?? "application/octet-stream",
            previewSnippet: preview
        )
    }
}
