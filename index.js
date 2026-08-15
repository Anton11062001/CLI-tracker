import { readFileSync, writeFileSync, existsSync } from "fs";

const EXPENSES_FILE = "expenses.json";

function saveExpenses(expense) {
  let expenses = [];

  // Файл есть — читаем и парсим. Пустой/битый файл = начинаем с []
  if (existsSync(EXPENSES_FILE)) {
    const raw = readFileSync(EXPENSES_FILE, "utf8").trim();
    if (raw) {
      expenses = JSON.parse(raw);
    }
  }

  expenses.push(expense);
  writeFileSync(EXPENSES_FILE, JSON.stringify(expenses, null, 2), "utf8");
  console.log(`Сохранено. Всего записей: ${expenses.length}`);
}

saveExpenses({
  date: "2026-08-12",
  amount: 13.0,
  category: "food",
  note: "обед",
});

saveExpenses({
  date: "2026-08-13",
  amount: 45.5,
  category: "transport",
  note: "такси",
});

saveExpenses({
  date: "2026-08-14",
  amount: 9.99,
  category: "food",
  note: "кофе",
});
