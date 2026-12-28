import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
    ArrowRight,
    Info,
    Plus,
    Wallet,
    WalletCards,
    TrendingDown,
    TrendingUp,
} from "lucide-react";

import {
    Bar,
    BarChart,
    CartesianGrid,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

// Current Month
import { useMonth } from "../context/MonthContext";

import AddTransactionModal from "../Modal/TransactionsModal";
import { type TransactionFormData } from "../Modal/TransactionsModal";
import { createTransactionApi, toBackendMethod } from "../api/transactionApi";

import { formatCurrency } from "../utils/formatCurrency";
import type { SummaryCard, MonthlyData, ExpenseData, Budget, Transaction } from "../type";

import { fetchDashboardData, type DashboardData } from "../api/dashboardApi";
import {
    toMonthlyData,
    toExpenseData,
    toBudgets,
    toTransactions,
    expenseTotal,
} from "../api/mappers";

const SUMMARY_CONFIG: Omit<SummaryCard, "amount">[] = [
    {
        title: "Total Balance",
        note: "Available across your wallet",
        icon: WalletCards,
        iconColor: "text-brand",
        iconBackground: "bg-brand-light",
    },
    {
        title: "Total Income",
        note: "All-time income",
        icon: TrendingUp,
        iconColor: "text-brand",
        iconBackground: "bg-brand-light",
    },
    {
        title: "Total Expenses",
        note: "All-time expenses",
        icon: TrendingDown,
        iconColor: "text-red-500",
        iconBackground: "bg-red-50",
    },
    {
        title: "Remaining Monthly Budget",
        note: "Current month",
        icon: Wallet,
        iconColor: "text-brand",
        iconBackground: "bg-brand-light",
    },
];

// GET Current month
// const CURRENT_MONTH = new Date().toLocaleDateString("en-US", { month: "long" });
// const CURRENT_MONTH_YEAR = `${CURRENT_MONTH} ${new Date().getFullYear()}`;



const Dashboard = () => {
    const [showAddTransaction, setShowAddTransaction] = useState(false);

    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Get Current Month 
    const { selectedMonth } = useMonth();
    const monthLabel = new Date(selectedMonth + "-15T12:00:00").toLocaleDateString(
        "en-US",
        { month: "long" }
    );

    const handleAddTransaction = async (transaction: TransactionFormData) => {
        try {
            await createTransactionApi({
                title: transaction.title,
                amount: transaction.amount,
                type: transaction.type,
                category: transaction.category,
                date: transaction.date,
                method: toBackendMethod(transaction.paymentMethod),
                note: transaction.note,
            });
            setShowAddTransaction(false);
            load();
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to create transaction");
        }
    };

    const load = () => {
        setLoading(true);
        setError(null);
        fetchDashboardData(selectedMonth)
            .then(setData)
            .catch((e) =>
                setError(e instanceof Error ? e.message : "Failed to load dashboard")
            )
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, [selectedMonth]);

    if (loading) {
        return (
            <div className="mx-auto max-w-[1440px] p-4 sm:p-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-32 animate-pulse rounded-xl border border-border bg-white p-5"
                        />
                    ))}
                </div>
                <div className="mt-4 h-72 animate-pulse rounded-xl border border-border bg-white" />
                <div className="mt-4 h-64 animate-pulse rounded-xl border border-border bg-white" />
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center p-4 sm:p-8">
                <div className="rounded-xl border border-border bg-white p-8 text-center shadow-sm">
                    <p className="text-sm font-semibold text-ink">
                        Couldn't load your dashboard
                    </p>
                    <p className="mt-2 text-xs text-muted">{error}</p>
                    <button
                        onClick={load}
                        className="mt-4 rounded-lg bg-brand px-4 py-2 text-xs font-medium text-white hover:bg-brand-dark"
                    >
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    const summaryCards: SummaryCard[] = [
        { ...SUMMARY_CONFIG[0], amount: data.summary.totalBalance },
        { ...SUMMARY_CONFIG[1], amount: data.summary.totalIncome },
        { ...SUMMARY_CONFIG[2], amount: data.summary.totalExpense },
        { ...SUMMARY_CONFIG[3], amount: data.summary.remainingMonthlyBudget },
    ];

    const monthlyData: MonthlyData[] = toMonthlyData(data);
    const expenseData: ExpenseData[] = toExpenseData(data);
    const transactions: Transaction[] = toTransactions(data);
    const budgets: Budget[] = toBudgets(data);
    const totalSpentThisMonth = expenseTotal(data);

    const isEmpty =
        data.summary.totalIncome === 0 &&
        data.summary.totalExpense === 0 &&
        data.recentTransactions.length === 0 &&
        data.monthlyBudgets.length === 0;

    if (isEmpty) {
        return (
            <div className="mx-auto max-w-[1440px] p-4 sm:p-8">
                <div className="mb-7">
                    <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                        A little clarity for your money.
                    </h1>
                    <p className="mt-2 text-sm text-muted">
                        Welcome to Pennywise. Add your first transaction to get started.
                    </p>
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-white p-8 text-center sm:p-12">
                    <Wallet size={32} className="text-muted" />
                    <p className="mt-3 text-sm font-semibold text-ink">
                        No financial data yet
                    </p>
                    <p className="mt-1 text-xs text-muted">
                        Once you add transactions and budgets, your dashboard will come alive here.
                    </p>
                    <button
                        onClick={() => setShowAddTransaction(true)}
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-dark sm:w-auto"
                    >
                        <Plus size={17} /> Add Transaction
                    </button>
                </div>

                {showAddTransaction && (
                    <AddTransactionModal
                        showAddTransaction={showAddTransaction}
                        setShowAddTransaction={setShowAddTransaction}
                        onSave={(transaction) => {
                            console.log("Saved:", transaction);
                            setShowAddTransaction(false);
                            load();
                        }}
                    />
                )}
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-[1440px] p-4 sm:p-8">
            {/* Page Heading */}
            <div className="mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                        A little clarity for your money.
                    </h1>
                    <p className="mt-2 text-xs text-muted sm:text-sm">
                        {`Welcome back, Yan. Here's your ${monthLabel} at a glance.`}
                    </p>
                </div>

                <button
                    onClick={() => setShowAddTransaction(true)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
                >
                    <Plus size={17} /> Add Transaction
                </button>
            </div>

            {/* Summary cards */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {summaryCards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <article
                            key={card.title}
                            className="rounded-xl border border-border bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-xs font-medium text-muted">{card.title}</p>
                                <div
                                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.iconBackground}`}
                                >
                                    <Icon size={16} className={card.iconColor} />
                                </div>
                            </div>
                            <div className="mt-3 flex items-baseline gap-2">
                                <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                                    {formatCurrency(card.amount)}
                                </h3>
                                <span className="text-[10px] text-muted">MMK</span>
                            </div>
                            <p className="mt-3 text-[11px] text-muted">{card.note}</p>
                        </article>
                    );
                })}
            </section>

            {/* Charts */}
            <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                <article className="rounded-xl border border-border bg-white p-4 shadow-sm sm:p-5 lg:col-span-2">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-ink">Income vs expenses</h2>
                        <span className="text-[10px] text-muted">Last 6 months</span>
                    </div>
                    <p className="mt-2 text-[11px] text-muted">
                        A steady month. You saved{" "}
                        {formatCurrency(
                            monthlyData.length > 0
                                ? monthlyData[monthlyData.length - 1].income -
                                    monthlyData[monthlyData.length - 1].expenses
                                : 0
                        )}{" "}
                        MMK.
                    </p>
                    <div className="mt-5 h-[200px] w-full sm:h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={monthlyData}
                                margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
                                barGap={5}
                            >
                                <CartesianGrid
                                    vertical={false}
                                    stroke="#edf1ef"
                                    strokeDasharray="3 3"
                                />
                                <XAxis
                                    dataKey="month"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#64777e", fontSize: 10 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#64777e", fontSize: 9 }}
                                    tickFormatter={(value) => `${value / 1000000}M`}
                                />
                                <Tooltip
                                    formatter={(value) =>
                                        `${Number(value).toLocaleString()} MMK`
                                    }
                                />
                                <Bar
                                    dataKey="income"
                                    name="Income"
                                    fill="#087f5b"
                                    radius={[3, 3, 0, 0]}
                                    maxBarSize={18}
                                />
                                <Bar
                                    dataKey="expenses"
                                    name="Expenses"
                                    fill="#c6ded4"
                                    radius={[3, 3, 0, 0]}
                                    maxBarSize={18}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-2 flex justify-center gap-5">
                        <span className="flex items-center gap-2 text-[10px] text-muted">
                            <span className="h-2 w-2 rounded-sm bg-brand" /> Income
                        </span>
                        <span className="flex items-center gap-2 text-[10px] text-muted">
                            <span className="h-2 w-2 rounded-sm bg-[#c6ded4]" /> Expenses
                        </span>
                    </div>
                </article>

                <article className="rounded-xl border border-border bg-white p-4 shadow-sm sm:p-5">
                    <h2 className="text-sm font-semibold text-ink">Where your money went</h2>
                    <p className="mt-2 text-[11px] text-muted">
                        {`Expenses by category · ${monthLabel}`}
                    </p>

                    {expenseData.length === 0 ? (
                        <p className="mt-6 text-center text-[11px] text-muted">
                            No expenses this month yet.
                        </p>
                    ) : (
                        <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row lg:flex-col xl:flex-row">
                            <div className="relative h-[155px] w-[155px] shrink-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={expenseData}
                                            dataKey="value"
                                            nameKey="name"
                                            innerRadius={48}
                                            outerRadius={68}
                                            paddingAngle={2}
                                            stroke="none"
                                        />
                                        <Tooltip formatter={(value) => `${value}%`} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-sm font-bold text-ink">
                                        {formatCurrency(totalSpentThisMonth)}
                                    </span>
                                    <span className="text-[9px] text-muted">MMK spent</span>
                                </div>
                            </div>

                            <div className="w-full space-y-2">
                                {expenseData.map((item) => (
                                    <div
                                        key={item.name}
                                        className="flex items-center justify-between gap-3 text-[10px]"
                                    >
                                        <span className="flex items-center gap-2 text-muted">
                                            <span
                                                className="h-2 w-2 rounded-full"
                                                style={{ backgroundColor: item.fill }}
                                            />
                                            {item.name}
                                        </span>
                                        <span className="font-medium text-ink">
                                            {item.value}%
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {expenseData.length > 0 && (
                        <div className="mt-3 flex items-center gap-2 rounded-lg bg-brand-light px-3 py-2">
                            <Info size={13} className="shrink-0 text-brand" />
                            <p className="text-[10px] text-brand-dark">
                                {expenseData[0].name} is your largest expense this month.
                            </p>
                        </div>
                    )}
                </article>
            </section>

            {/* Recent transactions and budgets */}
            <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {/* Recent transactions */}
                <article className="overflow-hidden rounded-xl border border-border bg-white shadow-sm lg:col-span-2">
                    <div className="flex items-center justify-between border-b border-border px-4 py-4 sm:px-5">
                        <h2 className="text-sm font-semibold text-ink">Recent transactions</h2>
                        <Link to={"/transactions"}>
                            <button className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:text-brand-dark">
                                View all <ArrowRight size={13} />
                            </button>
                        </Link>
                    </div>

                    {transactions.length === 0 ? (
                        <p className="p-6 text-center text-[11px] text-muted">
                            No transactions yet.
                        </p>
                    ) : (
                        <>
                            {/* Mobile cards */}
                            <div className="divide-y divide-border sm:hidden">
                                {transactions.map((transaction) => {
                                    const Icon = transaction.icon;
                                    return (
                                        <div
                                            key={transaction.id}
                                            className="flex items-center gap-3 px-4 py-3"
                                        >
                                            <div
                                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                                                    transaction.type === "income"
                                                        ? "bg-brand-light text-brand"
                                                        : "bg-background text-muted"
                                                }`}
                                            >
                                                <Icon size={14} />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-xs font-medium text-ink">
                                                    {transaction.title}
                                                </p>
                                                <p className="text-[10px] text-muted">
                                                    {transaction.category} · {transaction.date} ·{" "}
                                                    {transaction.method}
                                                </p>
                                            </div>
                                            <p
                                                className={`shrink-0 text-xs font-semibold ${
                                                    transaction.type === "income"
                                                        ? "text-brand"
                                                        : "text-ink"
                                                }`}
                                            >
                                                {formatCurrency(transaction.amount)}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Desktop table */}
                            <div className="hidden overflow-x-auto sm:block">
                                <table className="w-full min-w-[580px] text-left">
                                    <thead className="bg-background">
                                        <tr className="text-[10px] text-muted">
                                            <th className="px-4 py-3 font-medium">Transaction</th>
                                            <th className="px-3 py-3 font-medium">Category</th>
                                            <th className="px-3 py-3 font-medium">Date</th>
                                            <th className="px-3 py-3 font-medium">Method</th>
                                            <th className="px-4 py-3 text-right font-medium">
                                                Amount
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {transactions.map((transaction) => {
                                            const Icon = transaction.icon;
                                            return (
                                                <tr key={transaction.id} className="text-[10px]">
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-2">
                                                            <div
                                                                className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                                                                    transaction.type === "income"
                                                                        ? "bg-brand-light text-brand"
                                                                        : "bg-background text-muted"
                                                                }`}
                                                            >
                                                                <Icon size={14} />
                                                            </div>
                                                            <span className="font-medium text-ink">
                                                                {transaction.title}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-3 py-3 text-muted">
                                                        {transaction.category}
                                                    </td>
                                                    <td className="px-3 py-3 text-muted">
                                                        {transaction.date}
                                                    </td>
                                                    <td className="px-3 py-3 text-muted">
                                                        {transaction.method}
                                                    </td>
                                                    <td
                                                        className={`px-4 py-3 text-right font-semibold ${
                                                            transaction.type === "income"
                                                                ? "text-brand"
                                                                : "text-ink"
                                                        }`}
                                                    >
                                                        {formatCurrency(transaction.amount)}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </article>

                {/* Monthly budgets */}
                <article className="rounded-xl border border-border bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-ink">Monthly budgets</h2>
                        <Link to={"/budgets"}>
                            <button className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:text-brand-dark">
                                Manage <ArrowRight size={13} />
                            </button>
                        </Link>
                    </div>

                    <p className="mt-2 text-[10px] text-muted">
                        {formatCurrency(data.monthlyBudgets.reduce((s, b) => s + b.spent, 0))} of{" "}
                        {formatCurrency(data.monthlyBudgets.reduce((s, b) => s + b.limit, 0))} MMK
                        spent
                    </p>

                    {budgets.length === 0 ? (
                        <p className="mt-5 text-[11px] text-muted">
                            No budgets set for this month.
                        </p>
                    ) : (
                        <div className="mt-5 space-y-5">
                            {budgets.map((budget) => (
                                <div key={budget.id}>
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-[11px] font-medium text-ink">
                                            {budget.name}
                                        </span>
                                        <span
                                            className={`text-[10px] font-semibold ${
                                                budget.percentage > 100
                                                    ? "text-red-500"
                                                    : "text-brand"
                                            }`}
                                        >
                                            {budget.percentage}%
                                        </span>
                                    </div>
                                    <div className="h-1.5 overflow-hidden rounded-full bg-background">
                                        <div
                                            className={`h-full rounded-full ${budget.color}`}
                                            style={{
                                                width: `${Math.min(budget.percentage, 100)}%`,
                                            }}
                                        />
                                    </div>
                                    <p className="mt-1.5 text-[9px] text-muted">
                                        {formatCurrency(budget.spent)} /{" "}
                                        {formatCurrency(budget.limit)} MMK
                                        {budget.percentage > 100 && (
                                            <span className="ml-2 font-medium text-red-500">
                                                Over budget
                                            </span>
                                        )}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </article>
            </section>

            <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted">
                <p>A clearer picture, one transaction at a time.</p>
                <p>All amounts in Myanmar Kyat (MMK)</p>
            </footer>

            {showAddTransaction && (
                <AddTransactionModal
                    showAddTransaction={showAddTransaction}
                    setShowAddTransaction={setShowAddTransaction}
                    onSave={handleAddTransaction}
                />
            )}
        </div>
    );
};

export default Dashboard;