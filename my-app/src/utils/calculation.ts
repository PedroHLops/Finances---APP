import { Transaction } from "../hooks/useTransactions";

export interface Totals {
    income: number;
    expenses: number;
    currentBalance: number;
}

export const calculateTotals = (transactions: Transaction[]): Totals => {
    const income = transactions
        .filter((t) => t.type === 1)
        .reduce((sum, t) => sum + t.value, 0);

    const expenses = transactions
        .filter((t) => t.type === 0)
        .reduce((sum, t) => sum + t.value, 0);

    return {
        income,
        expenses,
        currentBalance: income - expenses,
    };
};

export interface ExpenseData {
    type: string;
    value: number;
    color: string;
    icon: string;
}

export const calculateMonthlyExpenses = (transactions: Transaction[]): ExpenseData[] => {
    const expenseMap: Record<string, { value: number; color: string; icon: string }> = {};

    transactions
        .filter((t) => t.type === 0)
        .forEach((t) => {
            if (!expenseMap[t.category_data.description]) {
                expenseMap[t.category_data.description] = {
                    value: 0,
                    color: t.category_data.color || "#999",
                    icon: t.category_data.icon || "help",
                };
            }
            expenseMap[t.category_data.description].value += t.value;
        });

    return Object.entries(expenseMap).map(([category, data]) => ({
        type: category,
        value: data.value,
        color: data.color,
        icon: data.icon,
    }));
};