import { readFileSync, writeFileSync } from "fs";

const EXPENSES_FILE = new URL("./expenses.json", import.meta.url);

export function loadExpenses() {
  try {
    const raw = readFileSync(EXPENSES_FILE, "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveExpenses(expenses) {
  writeFileSync(EXPENSES_FILE, JSON.stringify(expenses, null, 2), "utf8");
}
