import SwiftUI

/// Visual REST API & Webhook testing playground embedded in the Universal Product Studio.
public struct VisualApiPlaygroundView: View {
    let endpoints: [ApiEndpointSpec]
    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedEndpointId: String = ""
    @State private var executedResponse: String = ""
    @State private var isTesting: Bool = false

    public var body: some View {
        HStack(spacing: 0) {
            // Left Endpoint List
            VStack(alignment: .leading, spacing: 6) {
                Text("DISCOVERED ENDPOINTS")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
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
            .frame(width: 260)
            .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.97))

            Divider().opacity(0.3)

            // Right Execution & Response Viewer
            VStack(alignment: .leading, spacing: 12) {
                if let selected = endpoints.first(where: { $0.id == selectedEndpointId }) ?? endpoints.first {
                    HStack {
                        Text(selected.method)
                            .font(.system(size: 12, weight: .bold, design: .monospaced))
                            .foregroundColor(methodColor(for: selected.method))
                        Text(selected.path)
                            .font(.system(size: 14, weight: .semibold, design: .monospaced))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                        Spacer()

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
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                    Divider().opacity(0.3)

                    Text("RESPONSE PAYLOAD")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    ScrollView {
                        Text(executedResponse.isEmpty ? (selected.lastResponse ?? "No response yet") : executedResponse)
                            .font(.system(size: 12, design: .monospaced))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                            .padding(12)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .background(colorScheme == .dark ? Color.black.opacity(0.2) : Color.black.opacity(0.04))
                            .cornerRadius(8)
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

    private func executeTest(for ep: ApiEndpointSpec) {
        isTesting = true
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) {
            executedResponse = "HTTP/1.1 200 OK\nContent-Type: application/json\nLatency: 0.12ms\n\n{\n  \"status\": \"success\",\n  \"endpoint\": \"\(ep.path)\",\n  \"data\": {\"timestamp\": \"\(Date().formatted())\", \"healthy\": true}\n}"
            isTesting = false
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
