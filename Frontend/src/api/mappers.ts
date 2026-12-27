import type {
    MonthlyData,
    ExpenseData,
    Budget,
    Transaction,
} from "../type";

import type {
    DashboardData,
    RecentTransactionItem,
} from "./dashboardApi";

import {
    ArrowDownRight,
    CreditCard,
    Receipt,
    Utensils,
    ShoppingBag,
    GraduationCap,
    Wallet,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

// ---- Colors for pie chart (reuse your existing palette) ----
const PIE_COLORS = [
    "#087f5b",
    "#75ad99",
    "#df9876",
    "#8fb9ad",
    "#b8ccc5",
    "#c9b8a8",
];

// ---- Category → icon (fallback: Wallet) ----
const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
    food: Utensils,
    transport: CreditCard,
    shopping: ShoppingBag,
    education: GraduationCap,
    bills: Receipt,
    income: ArrowDownRight,
};

const iconForCategory = (category: string): LucideIcon => {
    const key = category.trim().toLowerCase();
    return CATEGORY_ICON_MAP[key] ?? Wallet;
};

// ---- Format a date string as "28 Nov" ----
export const formatShortDate = (iso: string): string =>
    new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
});

// ---- Bar chart data (map `expense` → `expenses`) ----
export const toMonthlyData = (
    data: DashboardData
): MonthlyData[] =>
    data.monthlyOverview.map((m) => ({
        month: m.month,
        income: m.income,
        expenses: m.expense, // ← renamed for recharts dataKey
}));

// ---- Pie chart data (map `category`/`amount` → `name`/`value` + fill) ----
export const toExpenseData = (data: DashboardData): ExpenseData[] => {
    const total = data.expenseBreakdown.reduce((sum, element) => sum + element.amount, 0);

    return data.expenseBreakdown.map((element, i) => ({
        name: element.category,
        // pie shows percentage (your UI renders `{item.value}%`)
        value: total > 0 ? Math.round((element.amount / total) * 1000) / 10 : 0,
        fill: PIE_COLORS[i % PIE_COLORS.length],
    }));
};

// ---- Budget cards ----
export const toBudgets = (data: DashboardData): Budget[] =>
    data.monthlyBudgets.map((budget, i) => ({
        id: `${budget.category}-${i}`,
        name: budget.category,
        spent: budget.spent,
        limit: budget.limit,
        percentage: Math.round(budget.percentageUsed),
        color: budget.percentageUsed > 100 
            ? "bg-red-500" 
            : budget.percentageUsed > 75
                ? "bg-amber-500"
                : "bg-brand"
        ,
}));

// ---- Recent transactions ----
export const toTransactions = (
    data: DashboardData
): Transaction[] =>
    data.recentTransactions.map((t) => ({
        id: t._id,
        title: t.title,
        category: t.category,
        date: formatShortDate(t.date),
        method: t.method,
        // your UI renders expenses as negative
        amount: t.type === "expense" ? -Math.abs(t.amount) : Math.abs(t.amount),
        type: t.type,
        icon: iconForCategory(t.category),
}));

// ---- Helper: pie total (for the center label "1.125M MMK spent") ----
export const expenseTotal = (data: DashboardData): number =>
    data.expenseBreakdown.reduce((sum, expense) => sum + expense.amount, 0);


