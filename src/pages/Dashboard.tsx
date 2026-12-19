import { useState } from "react";
import { Link } from "react-router";
import {
    ArrowDownRight,
    ArrowRight,
    CreditCard,
    Info,
    Plus,
    Receipt,
    Utensils,
    Wallet,
    WalletCards,
    TrendingDown,
    TrendingUp,
    type LucideIcon,
} from 'lucide-react'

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
} from 'recharts'
import AddTransactionModal from "../Modal/AddTransactionModal";
import { formatCurrency } from "../utils/formatCurrency";
// --------------------
// Dashboard sample data
// --------------------

interface SummaryCardProps {
    title: string;
    amount: number;
    note: string;
    icon: LucideIcon,
    iconColor: string;
    iconBackground: string;
};

interface monthlyDataProps {
    month: string;
    income: number;
    expenses: number;
};

interface expenseDataProps {
    name: string;
    value: number;
    fill: string;
};

interface transactionsProps {
    title: string;
    category: string;
    date: string;
    method: string;
    amount: number;
    type: string;
    icon: LucideIcon;
};

interface budgetsProps {
    name: string;
    spent: number;
    limit: number;
    percentage: number;
    color: string;
};

const summaryCards: SummaryCardProps[] = [
    {
        title: 'Total Balance',
        amount: 3425000,
        note: 'Available across your wallet',
        icon: WalletCards,
        iconColor: 'text-brand',
        iconBackground: 'bg-brand-light',
    },
    {
        title: 'Total Income',
        amount: 1850000,
        note: '12.1% vs last month',
        icon: TrendingUp,
        iconColor: 'text-brand',
        iconBackground: 'bg-brand-light',
    },
    {
        title: 'Total Expenses',
        amount: 1125000,
        note: '6.3% vs last month',
        icon: TrendingDown,
        iconColor: 'text-red-500',
        iconBackground: 'bg-red-50',
    },
    {
        title: 'Remaining Monthly Budget',
        amount: 375000,
        note: '25% of monthly budget left',
        icon: Wallet,
        iconColor: 'text-brand',
        iconBackground: 'bg-brand-light',
    },
];

const monthlyData: monthlyDataProps[] = [
    { month: 'Jun', income: 1500000, expenses: 1100000 },
    { month: 'Jul', income: 1650000, expenses: 1250000 },
    { month: 'Aug', income: 1550000, expenses: 1150000 },
    { month: 'Sep', income: 1800000, expenses: 1350000 },
    { month: 'Oct', income: 1750000, expenses: 1250000 },
    { month: 'Nov', income: 2000000, expenses: 1200000 },
];

const expenseData: expenseDataProps[] = [
    { name: 'Food', value: 28, fill: '#087f5b' },
    { name: 'Transport', value: 11, fill: '#75ad99' },
    { name: 'Shopping', value: 25, fill: '#df9876' },
    { name: 'Education', value: 9, fill: '#8fb9ad' },
    { name: 'Bills', value: 27, fill: '#b8ccc5' },
];

const transactions: transactionsProps[] = [
    {
        title: 'Weekly groceries',
        category: 'Food',
        date: '28 Nov',
        method: 'KBZPay',
        amount: -85000,
        type: 'expense',
        icon: Utensils,
    },
    {
        title: 'Freelance design',
        category: 'Income',
        date: '27 Nov',
        method: 'Bank Transfer',
        amount: +350000,
        type: 'income',
        icon: ArrowDownRight,
    },
    {
        title: 'Internet bill',
        category: 'Bills',
        date: '26 Nov',
        method: 'KBZPay',
        amount: -45000,
        type: 'expense',
        icon: Receipt,
    },
    {
        title: 'Grab ride',
        category: 'Transport',
        date: '25 Nov',
        method: 'Cash',
        amount: -8500,
        type: 'expense',
        icon: CreditCard,
    },
];

const budgets: budgetsProps[] = [
    {
        name: 'Food',
        spent: 320000,
        limit: 400000,
        percentage: 80,
        color: 'bg-brand',
    },
    {
        name: 'Shopping',
        spent: 280000,
        limit: 250000,
        percentage: 112,
        color: 'bg-red-500',
    },
    {
        name: 'Bills',
        spent: 300000,
        limit: 350000,
        percentage: 86,
        color: 'bg-brand',
    },
];

const Dashboard = () => {

    const [showAddTransaction, setShowAddTransaction] = useState(false);

    return (
        <div className="mx-auto max-w-[1440px] p-5 sm:p-8">

            {/* Page Heading */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                        A little clarity for your money.
                    </h1>

                    <p className="mt-2 text-sm text-muted">
                        Welcome back, Yan. Here's your December at a glance.
                    </p>
                </div>

                <button 
                    onClick={() => setShowAddTransaction(true)}
                    className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
                >
                    <Plus size={17} />
                    Add Transaction
                </button>
            </div>

            {/* Summary cards */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {summaryCards.map((card: SummaryCardProps) => {
                    const Icon = card.icon

                    return(
                        <article
                            key={card.title}
                            className="rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-xs font-medium text-muted">
                                    {card.title}
                                </p>

                                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.iconBackground}`}>
                                    <Icon size={16} className={card.iconColor} />
                                </div>
                            </div>

                            <div className="mt-3 flex items-baseline gap-2">
                                <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                                    {formatCurrency(card.amount)}
                                </h3>

                                <span className="text-[10px] text-muted">
                                    MMK
                                </span>
                            </div>

                            <p className="mt-3 text-[11px] text-muted">
                                {card.note}
                            </p>
                        </article>
                    )
                })}
            </section>

            {/* Charts */}
            <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">

                {/* Income  vs Expenses */}
                <article className="rounded-xl border border-border bg-white p-5 shadow-sm lg:col-span-2">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-ink">
                            Income vs expenses
                        </h2>
                        <span className="text-[10px] text-muted">
                            Last 6 months
                        </span>
                    </div>

                    <p className="mt-2 text-[11px] text-muted">
                        A steady month. You saved 725,000 MMK.
                    </p>

                    <div className="mt-5 h-[220px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={monthlyData}
                                margin={{top: 5, right: 5, left: -20, bottom: 0}}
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
                                    tick={{ fill: '#64777e', fontSize: 10}}
                                />

                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{fill: '#64777e', fontSize: 9}}
                                    tickFormatter={(value) => `${value / 1000000}M`}
                                />

                                <Tooltip
                                    formatter={(value) => `${Number(value).toLocaleString()} MMK`}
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
                            <span className="h-2 w-2 rounded-sm bg-brand" />
                            Income
                        </span>
                        <span className="flex items-center gap-2 text-[10px] text-muted">
                            <span className="h-2 w-2 rounded-sm bg-[#c6ded4]" />
                            Expenses
                        </span>
                    </div>
                </article>

                {/* Expenses breakdown */}
                <article className="rounded-xl border border-border bg-white p-5 shadow-sm">
                    <h2 className="text-sm font-semibold text-ink">
                        Where your money went
                    </h2>

                    <p className="mt-2 text-[11px] text-muted">
                        Expenses by category . December
                    </p>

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
                                    1.125M
                                </span>
                                <span className="text-[9px] text-muted">
                                    MMK spent
                                </span>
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

                    <div className="mt-3 flex items-center gap-2 rounded-lg bg-brand-light px-3 py-2">
                        <Info size={13} className="shrink-0 text-brand" />
                        <p className="text-[10px] text-brand-dark">
                            Food is your largest expense this month.
                        </p>
                    </div>

                </article>
            </section>

            {/*  Recent transition and budgets */}
            <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">

                {/* Recent transition */}
                <article className="overflow-hidden rounded-xl border border-border bg-white shadow-sm lg:col-span-2">
                    <div className="flex items-center justify-between border-b border-border px-5 py-4">
                        <h2 className="text-sm font-semibold text-ink">
                            Recent transactions
                        </h2>
                        
                        <Link to={"/transactions"}>
                            <button className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:text-brand-dark">
                                View all
                                <ArrowRight size={13} />
                            </button>
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[580px] text-left">
                            <thead className="bg-background">
                                <tr className="text-[10px] text-muted">
                                    <th className="px-4 py-3 font-medium">Transaction</th>
                                    <th className="px-3 py-3 font-medium">Category</th>
                                    <th className="px-3 py-3 font-medium">Date</th>
                                    <th className="px-3 py-3 font-medium">Method</th>
                                    <th className="px-4 py-3 text-right font-medium">Amount</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {transactions.map((transaction: transactionsProps) => {
                                    const Icon = transaction.icon;

                                    return(
                                        <tr key={transaction.title} className="text-[10px]">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                                                        transaction.type === 'income'
                                                        ? 'bg-brand-light text-brand'
                                                        : 'bg-background text-muted'
                                                    }`}>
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

                                            <td className={`px-4 py-3 text-right font-semibold ${
                                                transaction.type === 'income'
                                                ? 'text-brand'
                                                : 'text-ink'
                                            }`}>
                                                {formatCurrency(transaction.amount)}
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </article>

                {/* Monthly budgets */}
                <article className="rounded-xl border border-border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-ink">
                            Monthly budgets
                        </h2>
                        
                        <Link to={'/budgets'}>
                            <button className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:text-brand-dark">
                                Manage
                                <ArrowRight size={13} />
                            </button>
                        </Link>
                    </div>

                    <p className="mt-2 text-[10px] text-muted">
                        1,125,000 of 1,500,000 MMK spent
                    </p>

                    <div className="mt-5 space-y-5">
                        {budgets.map((budget: budgetsProps) => (
                            <div
                                key={budget.name}
                            >
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-[11px] font-medium text-ink">
                                        {budget.name}
                                    </span>

                                    <span className={`text-[10px] font-semibold ${
                                        budget.percentage > 100
                                        ? 'text-red-500'
                                        : 'text-brand'
                                        }`
                                    }>
                                        {budget.percentage}%
                                    </span>
                                </div>

                                <div className="h-1.5 overflow-hidden rounded-full bg-background">
                                    <div 
                                        className={`h-full rounded-full ${budget.color}`}
                                        style={{
                                        width: `${Math.min(budget.percentage, 100)}%`
                                        }}
                                    />
                                </div>

                                <p className="mt-1.5 text-[9px] text-muted">
                                    {formatCurrency(budget.spent)} / {formatCurrency(budget.limit)} MMK
                                    {budget.percentage > 100 && (
                                        <span className="ml-2 font-medium text-red-500">
                                        Over budget
                                        </span>
                                    )}
                                </p>
                            </div>
                        ))}
                    </div>
                </article>
            </section>

            {/* Footer */}
            <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted">
                <p>A clearer picture, one transaction at a time.</p>
                <p>All amounts in Myanmar Kyat (MMK)</p>
            </footer>

            {/* Add Transaction modal - initial UI */}
            {showAddTransaction && (
                <AddTransactionModal 
                    showAddTransaction={showAddTransaction} 
                    setShowAddTransaction={setShowAddTransaction} 
                    onSave={(transaction) => {
                        console.log('Saved:', transaction);
                    }}
                />
            )}

        </div>
    )
}

export default Dashboard;