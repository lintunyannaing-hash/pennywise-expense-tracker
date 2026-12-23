
import type { LucideIcon } from "lucide-react";

interface Transaction {
    id: string;
    title: string;
    category: string;
    date: string;
    method: string;
    amount: number;
    type: "income" | "expense";
    icon: LucideIcon;
}

interface SummaryCard {
    title: string;
    amount: number;
    note: string;
    icon: LucideIcon;
    iconColor: string;
    iconBackground: string;
}

interface MonthlyData {
    month: string;
    income: number;
    expenses: number;
}

interface ExpenseData {
    name: string;
    value: number;
    fill: string;
}

interface Budget {
    id: string,
    name: string;
    spent: number;
    limit: number;
    percentage: number;
    color: string;
    date?: string,
    note?: string,
}

// Export individual types
export type {
    Transaction,
    SummaryCard,
    MonthlyData,
    ExpenseData,
    Budget,
};

