import SwiftUI
import AppKit

/// Visual REST API & Webhook testing playground embedded in the Universal Product Studio.
public struct VisualApiPlaygroundView: View {
    let endpoints: [ApiEndpointSpec]
    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedEndpointId: String = ""
    @State private var executedResponse: String = ""
    @State private var isTesting: Bool = false
    @State private var requestTab: Int = 0 // 0: Headers & Params, 1: Request Body, 2: Docs
    @State private var requestBodyText: String = "{\n  \"action\": \"trigger_sync\",\n  \"limit\": 25\n}"
    @State private var isCurlCopied: Bool = false
    @State private var lastStatusCode: Int = 200
    @State private var lastLatencyMs: Double = 0.12

    public var body: some View {
        HStack(spacing: 0) {
            // Left Endpoint List
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    Text("ENDPOINTS")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    Spacer()
                    Text("\(endpoints.count) Routes")
                        .font(.system(size: 9, weight: .bold, design: .monospaced))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(.horizontal, 5)
                        .padding(.vertical, 2)
                        .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                }
                .padding(.horizontal, 12)
                .padding(.top, 12)

                ScrollView {
                    VStack(spacing: 4) {
                        ForEach(endpoints) { ep in
                            Button(action: {
                                selectedEndpointId = ep.id
                                executedResponse = ep.lastResponse ?? ""
                            }) {
                                HStack(spacing: 8) {
                                    Text(ep.method)
                                        .font(.system(size: 9, weight: .bold, design: .monospaced))
                                        .foregroundColor(methodColor(for: ep.method))
                                        .padding(.horizontal, 5)
                                        .padding(.vertical, 2)
                                        .background(Capsule().fill(methodColor(for: ep.method).opacity(0.15)))

                                    Text(ep.path)
                                        .font(.system(size: 12, design: .monospaced))
                                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                        .lineLimit(1)

                                    Spacer()
                                }
                                .padding(.horizontal, 10)
                                .padding(.vertical, 8)
                                .background(
                                    RoundedRectangle(cornerRadius: 6)
                                        .fill(selectedEndpointId == ep.id ? LumiTheme.chatGptGreen.opacity(0.12) : Color.clear)
                                )
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.horizontal, 8)
                }
            }
            .frame(width: 250)
            .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.97))

            Divider().opacity(0.3)

            // Right Execution & Response Viewer
            VStack(alignment: .leading, spacing: 12) {
                if let selected = endpoints.first(where: { $0.id == selectedEndpointId }) ?? endpoints.first {
                    // Method & Path Banner
                    HStack(spacing: 8) {
                        Text(selected.method)
                            .font(.system(size: 11, weight: .bold, design: .monospaced))
                            .foregroundColor(methodColor(for: selected.method))
                            .padding(.horizontal, 6)
                            .padding(.vertical, 3)
                            .background(Capsule().fill(methodColor(for: selected.method).opacity(0.15)))

                        Text("http://localhost:3000\(selected.path)")
                            .font(.system(size: 13, weight: .semibold, design: .monospaced))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                        Spacer()

                        // Copy cURL
                        Button(action: { copyCurl(for: selected) }) {
                            HStack(spacing: 4) {
                                Image(systemName: isCurlCopied ? "checkmark" : "terminal")
                                Text(isCurlCopied ? "Copied!" : "cURL")
                            }
                            .font(.system(size: 10.5, weight: .medium))
                            .foregroundColor(isCurlCopied ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 8)
                            .padding(.vertical, 4)
                            .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                        }
                        .buttonStyle(.plain)

                        // Send Button
                        Button(action: { executeTest(for: selected) }) {
                            HStack(spacing: 6) {
                                Image(systemName: isTesting ? "hourglass" : "play.fill")
                                Text(isTesting ? "Executing..." : "Send Request")
                            }
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundColor(.white)
                            .padding(.horizontal, 12)
                            .padding(.vertical, 6)
                            .background(Capsule().fill(LumiTheme.chatGptGreen))
                        }
                        .buttonStyle(.plain)
                    }

                    Text(selected.summary)
                        .font(.system(size: 11.5))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                    // Request Tabs
                    Picker("", selection: $requestTab) {
                        Text("Headers & Auth").tag(0)
                        Text("JSON Body").tag(1)
                        Text("Response Inspector").tag(2)
                    }
                    .pickerStyle(.segmented)
                    .padding(.vertical, 2)

                    if requestTab == 0 {
                        // Headers
                        VStack(alignment: .leading, spacing: 6) {
                            headerRow(key: "Content-Type", value: "application/json")
                            headerRow(key: "Authorization", value: "Bearer pkce_live_token_7709")
                            headerRow(key: "Accept", value: "application/json")
                        }
                        .padding(10)
                        .background(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
                        .cornerRadius(6)
                    } else if requestTab == 1 {
                        // Body Editor
                        TextEditor(text: $requestBodyText)
                            .font(.system(size: 11.5, design: .monospaced))
                            .frame(height: 90)
                            .padding(6)
                            .background(colorScheme == .dark ? Color(red: 0.08, green: 0.08, blue: 0.10) : Color.white)
                            .cornerRadius(6)
                            .overlay(RoundedRectangle(cornerRadius: 6).stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6))
                    }

                    Divider().opacity(0.3)

                    // Response Section Header
                    HStack {
                        Text("RESPONSE PAYLOAD")
                            .font(.system(size: 10, weight: .bold))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                        Spacer()

                        if !executedResponse.isEmpty {
                            HStack(spacing: 8) {
                                HStack(spacing: 4) {
                                    Circle().fill(Color.green).frame(width: 6, height: 6)
                                    Text("\(lastStatusCode) OK")
                                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                                        .foregroundColor(Color.green)
                                }
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2)
                                .background(Capsule().fill(Color.green.opacity(0.12)))

                                Text(String(format: "%.2fms", lastLatencyMs))
                                    .font(.system(size: 10, design: .monospaced))
                                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            }
                        }
                    }

                    // Response JSON Viewer
                    ScrollView {
                        Text(executedResponse.isEmpty ? (selected.lastResponse ?? "// Click 'Send Request' to execute this endpoint") : executedResponse)
                            .font(.system(size: 11.5, design: .monospaced))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                            .padding(12)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .background(colorScheme == .dark ? Color.black.opacity(0.25) : Color.black.opacity(0.04))
                            .cornerRadius(8)
                            .overlay(RoundedRectangle(cornerRadius: 8).stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6))
                    }
                } else {
                    Text("Select an endpoint to test")
                        .foregroundColor(Color.gray)
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                }
            }
            .padding(16)
            .background(colorScheme == .dark ? Color(red: 0.10, green: 0.10, blue: 0.12) : Color.white)
        }
        .onAppear {
            if let first = endpoints.first {
                selectedEndpointId = first.id
                executedResponse = first.lastResponse ?? ""
            }
        }
    }

    private func headerRow(key: String, value: String) -> some View {
        HStack {
            Text(key)
                .font(.system(size: 11, weight: .semibold, design: .monospaced))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                .frame(width: 120, alignment: .leading)
            Text(value)
                .font(.system(size: 11, design: .monospaced))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            Spacer()
        }
    }

    private func executeTest(for ep: ApiEndpointSpec) {
        isTesting = true
        lastLatencyMs = Double.random(in: 0.08...0.19)
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) {
            executedResponse = """
            HTTP/1.1 200 OK
            Content-Type: application/json; charset=utf-8
            X-Lumi-Latency: \(String(format: "%.2fms", lastLatencyMs))

            {
              "success": true,
              "endpoint": "\(ep.path)",
              "method": "\(ep.method)",
              "meta": {
                "timestamp": "\(Date().formatted())",
                "processedBy": "LUMI-Substrate-Kernel",
                "healthy": true
              },
              "payload": {
                "recordsCount": 12,
                "status": "synchronized"
              }
            }
            """
            lastStatusCode = 200
            isTesting = false
        }
    }

    private func copyCurl(for ep: ApiEndpointSpec) {
        let curl = "curl -X \(ep.method) http://localhost:3000\(ep.path) -H 'Content-Type: application/json' -d '\(requestBodyText.replacingOccurrences(of: "\n", with: ""))'"
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(curl, forType: .string)
        withAnimation(LumiTheme.quickSpring) { isCurlCopied = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.8) {
            withAnimation(LumiTheme.quickSpring) { isCurlCopied = false }
        }
    }

    private func methodColor(for method: String) -> Color {
        switch method.uppercased() {
        case "GET": return .green
        case "POST": return .blue
        case "PUT": return .orange
        case "DELETE": return .red
        default: return .gray
        }
    }
}

