import Foundation
import Network

/// Native, zero-dependency embedded HTTP local server using Apple's Network framework.
/// Serves sandboxed games at http://localhost:<port> and across LAN for in-app WebKit views, Safari/Chrome, and LAN mobile devices.
public final class PolyglotLocalWebServer: @unchecked Sendable {
    public static let shared = PolyglotLocalWebServer()

    private let lock = NSLock()
    private var activeServers: [Int: NWListener] = [:]
    private var rootDirectories: [Int: String] = [:]

    private init() {}

    /// Starts an HTTP web server for a specific project directory on its assigned port.
    public func startServer(for project: ProductProject) {
        startServer(port: project.localServerPort, rootDirectory: project.sandboxDirectory)
    }

    /// Starts an HTTP web server on the specified port serving files from rootDirectory.
    public func startServer(port: Int, rootDirectory: String) {
        lock.lock()
        defer { lock.unlock() }

        if activeServers[port] != nil {
            rootDirectories[port] = rootDirectory
            return
        }

        guard let nwPort = NWEndpoint.Port(rawValue: UInt16(port)) else { return }

        let params = NWParameters.tcp
        params.allowLocalEndpointReuse = true

        guard let listener = try? NWListener(using: params, on: nwPort) else {
            print("⚠️ Failed to create NWListener on port \(port)")
            return
        }

        rootDirectories[port] = rootDirectory
        activeServers[port] = listener

        listener.stateUpdateHandler = { state in
            switch state {
            case .ready:
                print("✨ Local HTTP Game Server active at http://localhost:\(port)")
            case .failed(let error):
                print("⚠️ Local HTTP Server port \(port) failed: \(error.localizedDescription)")
            default:
                break
            }
        }

        listener.newConnectionHandler = { [weak self] connection in
            self?.handleConnection(connection, port: port)
        }

        listener.start(queue: DispatchQueue.global(qos: .userInitiated))
    }

    /// Stops all running web servers.
    public func stopAll() {
        lock.lock()
        defer { lock.unlock() }
        for (_, listener) in activeServers {
            listener.cancel()
        }
        activeServers.removeAll()
        rootDirectories.removeAll()
    }

    // MARK: - HTTP Request Handling

    private func handleConnection(_ connection: NWConnection, port: Int) {
        connection.start(queue: DispatchQueue.global(qos: .userInitiated))

        connection.receive(minimumIncompleteLength: 1, maximumLength: 65536) { [weak self] data, _, isComplete, error in
            guard let self = self, let data = data, !data.isEmpty else {
                connection.cancel()
                return
            }

            guard let requestString = String(data: data, encoding: .utf8) else {
                connection.cancel()
                return
            }

            let responseData = self.processHttpRequest(requestString: requestString, port: port)
            connection.send(content: responseData, completion: .contentProcessed({ _ in
                connection.cancel()
            }))
        }
    }

    private func processHttpRequest(requestString: String, port: Int) -> Data {
        let firstLine = requestString.components(separatedBy: "\r\n").first ?? ""
        let parts = firstLine.components(separatedBy: " ")

        guard parts.count >= 2, parts[0] == "GET" || parts[0] == "HEAD" || parts[0] == "OPTIONS" else {
            return buildHttpResponse(statusCode: 400, statusText: "Bad Request", contentType: "text/plain", body: "Bad Request".data(using: .utf8)!)
        }

        if parts[0] == "OPTIONS" {
            return buildOptionsResponse()
        }

        var rawPath = parts[1].components(separatedBy: "?").first ?? "/"
        if rawPath == "/" || rawPath.isEmpty {
            rawPath = "/index.html"
        }

        let cleanPath = rawPath.trimmingCharacters(in: CharacterSet(charactersIn: "/"))

        self.lock.lock()
        let rootDir = self.rootDirectories[port] ?? ""
        self.lock.unlock()

        guard !rootDir.isEmpty else {
            return buildHttpResponse(statusCode: 500, statusText: "Internal Error", contentType: "text/plain", body: "No root directory".data(using: .utf8)!)
        }

        let filePath = (rootDir as NSString).appendingPathComponent(cleanPath)
        let fileUrl = URL(fileURLWithPath: filePath)

        guard FileManager.default.fileExists(atPath: filePath),
              let fileData = try? Data(contentsOf: fileUrl) else {
            // Fallback: If root index.html exists, return index.html
            let fallbackPath = (rootDir as NSString).appendingPathComponent("index.html")
            if let fallbackData = try? Data(contentsOf: URL(fileURLWithPath: fallbackPath)) {
                return buildHttpResponse(statusCode: 200, statusText: "OK", contentType: "text/html; charset=utf-8", body: fallbackData)
            }
            return buildHttpResponse(statusCode: 404, statusText: "Not Found", contentType: "text/plain", body: "File Not Found: \(cleanPath)".data(using: .utf8)!)
        }

        let contentType = mimeType(for: fileUrl.pathExtension)
        return buildHttpResponse(statusCode: 200, statusText: "OK", contentType: contentType, body: fileData)
    }

    private func buildOptionsResponse() -> Data {
        var header = "HTTP/1.1 204 No Content\r\n"
        header += "Access-Control-Allow-Origin: *\r\n"
        header += "Access-Control-Allow-Methods: GET, HEAD, OPTIONS\r\n"
        header += "Access-Control-Allow-Headers: *\r\n"
        header += "Connection: close\r\n\r\n"
        return header.data(using: .utf8) ?? Data()
    }

    private func buildHttpResponse(statusCode: Int, statusText: String, contentType: String, body: Data) -> Data {
        var header = "HTTP/1.1 \(statusCode) \(statusText)\r\n"
        header += "Content-Type: \(contentType)\r\n"
        header += "Content-Length: \(body.count)\r\n"
        header += "Access-Control-Allow-Origin: *\r\n"
        header += "Access-Control-Allow-Methods: GET, HEAD, OPTIONS\r\n"
        header += "Access-Control-Allow-Headers: *\r\n"
        header += "Cross-Origin-Opener-Policy: same-origin-allow-popups\r\n"
        header += "Cross-Origin-Embedder-Policy: require-corp\r\n"
        header += "Cache-Control: no-cache\r\n"
        header += "Connection: close\r\n\r\n"

        var response = header.data(using: .utf8) ?? Data()
        response.append(body)
        return response
    }

    private func mimeType(for ext: String) -> String {
        switch ext.lowercased() {
        case "html", "htm": return "text/html; charset=utf-8"
        case "js", "mjs": return "application/javascript; charset=utf-8"
        case "json": return "application/json; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "gif": return "image/gif"
        case "svg": return "image/svg+xml"
        case "wasm": return "application/wasm"
        case "mp3": return "audio/mpeg"
        case "wav": return "audio/wav"
        case "ogg": return "audio/ogg"
        default: return "application/octet-stream"
        }
    }
}
