import { Command } from "commander";
import { addExpense, listExpenses, totalExpenses } from "./commands.js";
import { initDatabase } from "./database.js";

const program = new Command();

initDatabase();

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
    addExpense(options);
  });

program
  .command("list")
  .description("Список расходов")
  .option("--category <name>", "категория")
  .option("--from <date>", "начало периода YYYY-MM-DD")
  .option("--to <date>", "конец периода YYYY-MM-DD")
  .action((options) => {
    listExpenses(options);
  });

program
  .command("total")
  .description("Сумма расходов")
  .option("--category <name>", "категория")
  .action((options) => {
    totalExpenses(options);
  });

program.parse(process.argv);

