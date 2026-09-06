import Database from "better-sqlite3";
import { fileURLToPath } from "node:url";

const DB_FILE = fileURLToPath(
  new URL("./expenses.db", import.meta.url),
);

export const db = new Database(DB_FILE);

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT ''
    )
  `);
}