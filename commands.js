import { loadExpenses, saveExpenses } from "./storage.js";

export function filterExpenses(expenses, options) {
  return expenses.filter((expense) => {
    if (options.category && expense.category !== options.category) return false;
    if (options.from && expense.date < options.from) return false;
    if (options.to && expense.date > options.to) return false;
    return true;
  });
}

export function addExpense(options) {
  const expenses = loadExpenses();
  const expense = {
    date: new Date().toISOString().slice(0, 10),
    amount: Number(options.amount),
    category: options.category,
    note: options.note ?? "",
  };

  expenses.push(expense);
  saveExpenses(expenses);
  console.log(`Сохранено. Всего записей: ${expenses.length}`);
}

export function listExpenses(options) {
  const expenses = filterExpenses(loadExpenses(), options);

  expenses.forEach((expense) => {
    console.log(expense.date, expense.amount, expense.category);
  });
}

export function totalExpenses(options) {
  const expenses = filterExpenses(loadExpenses(), options);
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  console.log(total);
}
