import SwiftUI

/// Visual SQLite & BroccoliDB table explorer embedded in the Universal Product Studio.
public struct VisualDatabaseExplorerView: View {
    let tables: [DatabaseTableSpec]
    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedTableId: String = ""
    @State private var searchText: String = ""

    public var body: some View {
        HStack(spacing: 0) {
            // Left Tables List
            VStack(alignment: .leading, spacing: 6) {
                Text("DATABASE TABLES")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .padding(.horizontal, 12)
                    .padding(.top, 12)

                ScrollView {
                    VStack(spacing: 4) {
                        ForEach(tables) { table in
                            Button(action: { selectedTableId = table.id }) {
                                HStack(spacing: 8) {
                                    Image(systemName: "tablecells.fill")
                                        .font(.system(size: 11))
                                        .foregroundColor(LumiTheme.chatGptGreen)

                                    Text(table.tableName)
                                        .font(.system(size: 12, weight: .medium, design: .monospaced))
                                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                    Spacer()

                                    Text("\(table.rowCount)")
                                        .font(.system(size: 10, design: .monospaced))
                                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                }
                                .padding(.horizontal, 10)
                                .padding(.vertical, 8)
                                .background(
                                    RoundedRectangle(cornerRadius: 6)
                                        .fill(selectedTableId == table.id ? LumiTheme.chatGptGreen.opacity(0.12) : Color.clear)
                                )
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.horizontal, 8)
                }
            }
            .frame(width: 220)
            .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.97))

            Divider().opacity(0.3)

            // Right Table Schema & Data Viewer
            VStack(alignment: .leading, spacing: 12) {
                if let selected = tables.first(where: { $0.id == selectedTableId }) ?? tables.first {
                    HStack {
                        VStack(alignment: .leading, spacing: 2) {
                            Text(selected.tableName)
                                .font(.system(size: 15, weight: .bold, design: .monospaced))
                                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                            Text("\(selected.rowCount) records · \(selected.columns.count) columns")
                                .font(.system(size: 11))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        }

                        Spacer()

                        TextField("Search rows...", text: $searchText)
                            .textFieldStyle(.roundedBorder)
                            .frame(width: 180)
                    }

                    // Columns Badges
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 6) {
                            ForEach(selected.columns, id: \.self) { col in
                                HStack(spacing: 4) {
                                    Text(col)
                                        .font(.system(size: 10, weight: .semibold, design: .monospaced))
                                    Text("TEXT")
                                        .font(.system(size: 8, design: .monospaced))
                                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                }
                                .padding(.horizontal, 8)
                                .padding(.vertical, 4)
                                .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                            }
                        }
                    }

                    Divider().opacity(0.3)

                    // Simulated Data Grid
                    VStack(alignment: .leading, spacing: 0) {
                        // Header
                        HStack {
                            ForEach(selected.columns, id: \.self) { col in
                                Text(col.uppercased())
                                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    .frame(maxWidth: .infinity, alignment: .leading)
                            }
                        }
                        .padding(.horizontal, 12)
                        .padding(.vertical, 8)
                        .background(colorScheme == .dark ? Color.black.opacity(0.2) : Color.black.opacity(0.04))

                        Divider().opacity(0.2)

                        // Rows
                        ScrollView {
                            VStack(spacing: 0) {
                                ForEach(0..<5, id: \.self) { rowIdx in
                                    HStack {
                                        ForEach(selected.columns, id: \.self) { col in
                                            Text(mockValue(for: col, row: rowIdx))
                                                .font(.system(size: 11, design: .monospaced))
                                                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                                .frame(maxWidth: .infinity, alignment: .leading)
                                        }
                                    }
                                    .padding(.horizontal, 12)
                                    .padding(.vertical, 8)
                                    .background(rowIdx % 2 == 0 ? (colorScheme == .dark ? Color.white.opacity(0.01) : Color.black.opacity(0.01)) : Color.clear)

                                    Divider().opacity(0.1)
                                }
                            }
                        }
                    }
                    .background(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.11) : Color.white)
                    .cornerRadius(8)
                    .overlay(RoundedRectangle(cornerRadius: 8).stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6))
                }
            }
            .padding(16)
            .background(colorScheme == .dark ? Color(red: 0.10, green: 0.10, blue: 0.12) : Color.white)
        }
        .onAppear {
            if let first = tables.first {
                selectedTableId = first.id
            }
        }
    }

    private func mockValue(for column: String, row: Int) -> String {
        switch column.lowercased() {
        case "id": return "rec_\(1000 + row)"
        case "email": return "user\(row + 1)@lumi.ai"
        case "tier": return row % 2 == 0 ? "Enterprise" : "Pro"
        case "amount": return "$\(Double(row + 1) * 49.99)"
        case "status": return "Verified"
        case "actor": return "LUMI-Agent"
        case "action": return "fast_path_sync"
        case "latency_ms": return "0.12ms"
        default: return "\(column)_\(row)"
        }
    }
}
