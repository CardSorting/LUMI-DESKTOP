import Foundation

public struct SchemaMigrationPlan: Sendable {
    public let tableName: String
    public let ddlStatement: String
    public let seedRowCount: Int
}

/// Headless Database Schema Migrator and Mock Data Seeder.
public final class HeadlessDatabaseMigratorService: Sendable {
    public static let shared = HeadlessDatabaseMigratorService()

    private init() {}

    /// Generates DDL schema and seeding strategy tailored for a project prompt.
    public func planSchema(for prompt: String) -> [SchemaMigrationPlan] {
        let lower = prompt.lowercased()
        var plans: [SchemaMigrationPlan] = []

        if lower.contains("ecommerce") || lower.contains("store") || lower.contains("shop") {
            plans.append(SchemaMigrationPlan(
                tableName: "products",
                ddlStatement: "CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, title TEXT, price REAL, stock INTEGER, category TEXT);",
                seedRowCount: 24
            ))
            plans.append(SchemaMigrationPlan(
                tableName: "orders",
                ddlStatement: "CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, customer_email TEXT, total REAL, status TEXT, created_at DATETIME);",
                seedRowCount: 50
            ))
        } else if lower.contains("crm") || lower.contains("sales") || lower.contains("lead") {
            plans.append(SchemaMigrationPlan(
                tableName: "contacts",
                ddlStatement: "CREATE TABLE IF NOT EXISTS contacts (id TEXT PRIMARY KEY, name TEXT, company TEXT, email TEXT, status TEXT);",
                seedRowCount: 40
            ))
            plans.append(SchemaMigrationPlan(
                tableName: "deals",
                ddlStatement: "CREATE TABLE IF NOT EXISTS deals (id TEXT PRIMARY KEY, title TEXT, value REAL, stage TEXT, probability REAL);",
                seedRowCount: 20
            ))
        } else {
            plans.append(SchemaMigrationPlan(
                tableName: "records",
                ddlStatement: "CREATE TABLE IF NOT EXISTS records (id TEXT PRIMARY KEY, name TEXT, value TEXT, metadata JSON, updated_at DATETIME);",
                seedRowCount: 30
            ))
        }

        return plans
    }
}
