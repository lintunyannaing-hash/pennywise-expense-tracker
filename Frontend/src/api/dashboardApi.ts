import axios from "axios";

// ---- Types matching GET /api/dashboard response ----
export interface DashboardSummary {
    totalBalance: number;
    totalIncome: number;
    totalExpense: number;
    remainingMonthlyBudget: number;
}

export interface MonthlyOverviewItem {
    month: string;
    income: number;
    expense: number;
}

export interface ExpenseBreakdownItem {
    category: string;
    amount: number;
}

export interface RecentTransactionItem {
    _id: string;
    title: string;
    amount: number;
    type: "income" | "expense";
    category: string;
    date: string;
    method: string;
}

export interface MonthlyBudgetItem {
    category: string;
    spent: number;
    limit: number;
    remaining: number;
    percentageUsed: number;
}

export interface DashboardData {
    summary: DashboardSummary;
    monthlyOverview: MonthlyOverviewItem[];
    expenseBreakdown: ExpenseBreakdownItem[];
    recentTransactions: RecentTransactionItem[];
    monthlyBudgets: MonthlyBudgetItem[];
}

interface DashboardApiResponse {
    success: boolean;
    data: DashboardData;
    message?: string;
}

// Base URL: VITE_API_URL (e.g. http://localhost:5000/api) with dev fallback
const API_BASE_URL =
    import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
});

export async function fetchDashboardData(
    month?: string
): Promise<DashboardData> {
    const { data } = await api.get<DashboardApiResponse>("/dashboard", {
        params: month ? { month } : undefined,
    });

    if (!data.success) {
        throw new Error(data.message ?? "Dashboard API returned success: false");
    }

    return data.data;
}

export { api };