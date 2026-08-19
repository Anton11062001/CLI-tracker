import { readFileSync, writeFileSync } from "fs";
import { Command } from "commander";

const EXPENSES_FILE = "expenses.json";

function loadExpenses() {
  try {
    const raw = readFileSync(EXPENSES_FILE, "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveExpense(expense) {
  const expenses = loadExpenses();
  expenses.push(expense);
  writeFileSync(EXPENSES_FILE, JSON.stringify(expenses, null, 2), "utf8");
  console.log(`Сохранено. Всего записей: ${expenses.length}`);
}

const program = new Command();

program
  .name("cli-tracker")
  .description("CLI-трекер расходов");

program
  .command("add")
  .description("Добавить расход")
  .requiredOption("--amount <number>", "сумма расхода")
  .requiredOption("--category <name>", "категория")
  .option("--note <text>", "заметка")
  .action((options) => {
    const expense = {
      date: new Date().toISOString().slice(0, 10),
      amount: Number(options.amount ?? 0),
      category: options.category,
      note: options.note ?? "",
    };
    saveExpense(expense);
  });

program
  .command("list")
  .description("Список расходов")
  .action(() => {
    const expenses = loadExpenses();
    console.log(expenses);
  });
 
program.parse(process.argv);
