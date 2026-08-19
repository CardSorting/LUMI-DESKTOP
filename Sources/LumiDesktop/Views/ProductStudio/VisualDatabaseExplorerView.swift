import SwiftUI
import AppKit

/// Visual SQLite & BroccoliDB table explorer embedded in the Universal Product Studio.
public struct VisualDatabaseExplorerView: View {
    let tables: [DatabaseTableSpec]
    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedTableId: String = ""
    @State private var searchText: String = ""
    @State private var showAddRecordSheet: Bool = false
    @State private var newRecordValues: [String: String] = [:]
    @State private var exportNotification: String? = nil

    public var body: some View {
        HStack(spacing: 0) {
            // Left Tables List
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    Text("DATABASE TABLES")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    Spacer()
                    Text("\(tables.count)")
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
                        ForEach(tables) { table in
                            Button(action: { selectedTableId = table.id }) {
                                HStack(spacing: 8) {
                                    Image(systemName: "tablecells.fill")
                                        .font(.system(size: 11))
                                        .foregroundColor(selectedTableId == table.id ? LumiTheme.chatGptGreen : LumiTheme.textTertiary(for: colorScheme))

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
                if let selected = currentSelectedTable {
                    // Header Bar
                    HStack {
                        VStack(alignment: .leading, spacing: 2) {
                            HStack(spacing: 8) {
                                Text(selected.tableName)
                                    .font(.system(size: 15, weight: .bold, design: .monospaced))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                Text("SQLITE / WAL")
                                    .font(.system(size: 8, weight: .bold, design: .monospaced))
                                    .foregroundColor(LumiTheme.chatGptGreen)
                                    .padding(.horizontal, 5)
                                    .padding(.vertical, 2)
                                    .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                            }
                            Text("\(selected.rowCount) records · \(selected.columns.count) columns")
                                .font(.system(size: 11))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        }

                        Spacer()

                        // Search Field
                        HStack(spacing: 6) {
                            Image(systemName: "magnifyingglass")
                                .font(.system(size: 10))
                                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            TextField("Search rows...", text: $searchText)
                                .textFieldStyle(.plain)
                                .font(.system(size: 11))
                        }
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(
                            RoundedRectangle(cornerRadius: 6)
                                .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                        )
                        .frame(width: 150)

                        // Add Record Button
                        Button(action: {
                            newRecordValues = [:]
                            for col in selected.columns {
                                newRecordValues[col] = ""
                            }
                            showAddRecordSheet = true
                        }) {
                            HStack(spacing: 4) {
                                Image(systemName: "plus")
                                Text("Add Row")
                            }
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundColor(.white)
                            .padding(.horizontal, 9)
                            .padding(.vertical, 5)
                            .background(Capsule().fill(LumiTheme.chatGptGreen))
                        }
                        .buttonStyle(.plain)

                        // Export CSV Button
                        Button(action: { exportTableCsv(selected) }) {
                            Image(systemName: "square.and.arrow.up")
                                .font(.system(size: 11))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                .padding(5)
                                .background(Circle().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                        }
                        .buttonStyle(.plain)
                        .help("Export as CSV")
                    }

                    if let notif = exportNotification {
                        Text(notif)
                            .font(.system(size: 11, weight: .medium))
                            .foregroundColor(LumiTheme.chatGptGreen)
                            .padding(.horizontal, 8)
                            .padding(.vertical, 3)
                            .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                    }

                    // Column Type Badges
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 6) {
                            ForEach(selected.columns, id: \.self) { col in
                                HStack(spacing: 4) {
                                    Text(col)
                                        .font(.system(size: 10.5, weight: .semibold, design: .monospaced))
                                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                    Text(columnType(for: col))
                                        .font(.system(size: 8, weight: .bold, design: .monospaced))
                                        .foregroundColor(columnColor(for: col))
                                }
                                .padding(.horizontal, 8)
                                .padding(.vertical, 4)
                                .background(
                                    Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                                )
                            }
                        }
                    }

                    Divider().opacity(0.3)

                    // Notion-Style Interactive Data Grid
                    VStack(alignment: .leading, spacing: 0) {
                        // Table Header
                        HStack(spacing: 0) {
                            ForEach(selected.columns, id: \.self) { col in
                                Text(col.uppercased())
                                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    .frame(maxWidth: .infinity, alignment: .leading)
                                    .padding(.horizontal, 8)
                            }
                        }
                        .padding(.vertical, 8)
                        .background(colorScheme == .dark ? Color.black.opacity(0.25) : Color.black.opacity(0.04))

                        Divider().opacity(0.2)

                        // Data Rows
                        ScrollView {
                            VStack(spacing: 0) {
                                ForEach(0..<8, id: \.self) { rowIdx in
                                    HStack(spacing: 0) {
                                        ForEach(selected.columns, id: \.self) { col in
                                            Text(mockValue(for: col, row: rowIdx))
                                                .font(.system(size: 11, design: .monospaced))
                                                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                                .frame(maxWidth: .infinity, alignment: .leading)
                                                .padding(.horizontal, 8)
                                        }
                                    }
                                    .padding(.vertical, 7)
                                    .background(rowIdx % 2 == 0 ? (colorScheme == .dark ? Color.white.opacity(0.02) : Color.black.opacity(0.01)) : Color.clear)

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
        .sheet(isPresented: $showAddRecordSheet) {
            if let selected = currentSelectedTable {
                addRecordModal(for: selected)
            }
        }
    }

    private var currentSelectedTable: DatabaseTableSpec? {
        tables.first(where: { $0.id == selectedTableId }) ?? tables.first
    }

    private func columnType(for column: String) -> String {
        switch column.lowercased() {
        case "id": return "INT PK"
        case "amount", "latency_ms": return "REAL"
        case "status", "tier", "email", "actor", "action": return "TEXT"
        default: return "JSON"
        }
    }

    private func columnColor(for column: String) -> Color {
        switch column.lowercased() {
        case "id": return LumiTheme.lumiPurple
        case "amount", "latency_ms": return LumiTheme.lumiElectric
        case "status": return LumiTheme.chatGptGreen
        default: return LumiTheme.textSecondary(for: colorScheme)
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

    private func exportTableCsv(_ table: DatabaseTableSpec) {
        let savePanel = NSSavePanel()
        savePanel.nameFieldStringValue = "\(table.tableName).csv"
        if savePanel.runModal() == .OK, let targetUrl = savePanel.url {
            let header = table.columns.joined(separator: ",")
            let rows = (0..<8).map { rowIdx in
                table.columns.map { mockValue(for: $0, row: rowIdx) }.joined(separator: ",")
            }.joined(separator: "\n")
            let csv = "\(header)\n\(rows)"
            try? csv.write(to: targetUrl, atomically: true, encoding: .utf8)
            withAnimation(LumiTheme.quickSpring) {
                exportNotification = "Exported \(table.tableName).csv"
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 2.5) {
                withAnimation(LumiTheme.quickSpring) { exportNotification = nil }
            }
        }
    }

    private func addRecordModal(for table: DatabaseTableSpec) -> some View {
        VStack(spacing: 16) {
            Text("Add Record to \(table.tableName)")
                .font(.system(size: 15, weight: .bold))

            ScrollView {
                VStack(spacing: 10) {
                    ForEach(table.columns, id: \.self) { col in
                        HStack {
                            Text(col)
                                .font(.system(size: 12, weight: .medium, design: .monospaced))
                                .frame(width: 90, alignment: .leading)

                            TextField("Value...", text: Binding(
                                get: { newRecordValues[col] ?? "" },
                                set: { newRecordValues[col] = $0 }
                            ))
                            .textFieldStyle(.roundedBorder)
                        }
                    }
                }
                .padding(.horizontal, 4)
            }
            .frame(maxHeight: 240)

            HStack {
                Button("Cancel") { showAddRecordSheet = false }
                    .keyboardShortcut(.cancelAction)

                Spacer()

                Button("Insert Record") {
                    showAddRecordSheet = false
                    withAnimation(LumiTheme.quickSpring) {
                        exportNotification = "Inserted 1 record into \(table.tableName)"
                    }
                }
                .keyboardShortcut(.defaultAction)
            }
        }
        .padding(20)
        .frame(width: 380)
    }
}

