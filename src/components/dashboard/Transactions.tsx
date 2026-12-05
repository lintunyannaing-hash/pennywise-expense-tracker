import { useState, useEffect } from "react";

import {
    ArrowDownLeft,
    ArrowUpRight,
    CalendarDays,
    ChevronDown,
    Download,
    Plus,
    Search,
    Utensils,
    ShoppingBag,
    Car,
    Receipt,
    GraduationCap,
    Wallet,
    X,
    Pen,
    Trash,
} from 'lucide-react'

// Sample transaction data for the UI
const transactionData = [
    {
        id: 1,
        title: 'Weekly groceries',
        category: 'Food',
        date: 'November 28, 2026',
        method: 'KBZPay',
        amount: 85000,
        type: 'Expense',
        icon: Utensils,
        color: 'bg-orange-50 text-orange-600',
    },
    {
        id: 2,
        title: 'Freelance design',
        category: 'Salary',
        date: 'November 27, 2026',
        method: 'Bank Transfer',
        amount: 350000,
        type: 'Income',
        icon: Wallet,
        color: 'bg-brand-light text-brand',
    },
    {
        id: 3,
        title: 'Internet bill',
        category: 'Bills',
        date: 'November 26, 2026',
        method: 'KBZPay',
        amount: 45000,
        type: 'Expense',
        icon: Receipt,
        color: 'bg-blue-50 text-blue-600',
    },
    {
        id: 4,
        title: 'Grab ride',
        category: 'Transport',
        date: 'November 25, 2026',
        method: 'Cash',
        amount: 8500,
        type: 'Expense',
        icon: Car,
        color: 'bg-purple-50 text-purple-600',
    },
    {
        id: 5,
        title: 'Online course',
        category: 'Education',
        date: 'November 23, 2026',
        method: 'KBZPay',
        amount: 65000,
        type: 'Expense',
        icon: GraduationCap,
        color: 'bg-indigo-50 text-indigo-600',
    },
    {
        id: 6,
        title: 'New headphones',
        category: 'Shopping',
        date: 'November 21, 2026',
        method: 'Cash',
        amount: 120000,
        type: 'Expense',
        icon: ShoppingBag,
        color: 'bg-pink-50 text-pink-600',
    },
    {
        id: 7,
        title: 'Project payment',
        category: 'Salary',
        date: 'November 19, 2026',
        method: 'Bank Transfer',
        amount: 500000,
        type: 'Income',
        icon: Wallet,
        color: 'bg-brand-light text-brand',
    },
];

const Categories = ['All categories', 'Food', 'Salary', 'Bills', 'Transport', 'Education', 'Shopping', 'Others...'];

const TransactionType = [
    {label: 'All transaction', value: 'All'},
    {label: 'Income', value: 'Income'},
    {label: 'Expenses', value: 'Expense'},
];

const formatAmount = (amount: number) => {
    return amount.toLocaleString('en-US');
}

const Transactions = () => {

    const [activeType, setActiveType] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All categories');
    const [showFilters, setShowFilters] = useState(false);
    const [showAddTransaction, setShowAddTransaction] = useState(false);

    const [selectedDate, setSelectedDate] = useState("");
    const filteredTransactions = transactionData.filter((transaction) => {
        const matchType = 
            activeType === 'All' || transaction.type === activeType;
        
        const matchCategory =
            activeCategory === 'All categories' ||
            transaction.category === activeCategory;

        const matchSearch = 
            transaction.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            transaction.category.toLowerCase().includes(searchQuery.toLowerCase());

        const matchDate =
            !selectedDate ||
            new Date(transaction.date).toDateString() ===
            new Date(selectedDate + "T12:00:00").toDateString();

        return matchType && matchCategory && matchSearch && matchDate;
    });

    const itemsPerPage: number = 5;
    const totalPages: number = Math.ceil(filteredTransactions.length / itemsPerPage);
    const [currentPage, setCurrentPage] = useState(1);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedTransactions = filteredTransactions.slice(
        startIndex,
        startIndex + itemsPerPage
    )

    useEffect(() => {
        setCurrentPage(1);
    }, [activeType, activeCategory, searchQuery, selectedDate])

    return (
        <div className="mx-auto max-w-[1400px] p-5 sm:p-8">

            {/* Page heading */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-ink">
                        Your Transactions
                    </h1>
                    <p className="mt-2 text-sm text-muted">
                        Keep track of where your money comes from and where it goes.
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
            <section className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <article className="rounded-xl border border-border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted">
                            Income this month
                        </p>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-brand">
                            <ArrowDownLeft size={18} />
                        </div>
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-ink">
                        +1,850,000 <span className="text-xs font-normal text-muted">MMK</span>
                    </h2>
                </article>

                <article className="rounded-xl border border-border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted">
                            Expenses this month
                        </p>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500">
                            <ArrowUpRight size={18} />
                        </div>
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-red-500">
                        -1,125,500 <span className="text-xs font-normal text-muted">MMK</span>
                    </h2>
                </article>

                <article className="rounded-xl border border-border bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted">
                            Net Cash flow
                        </p>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <Wallet size={18} />
                        </div>
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-ink">
                        +725,500 <span className="text-xs font-normal text-muted">MMK</span>
                    </h2>
                </article>
            </section>

            {/* Transactions table */}
            <section className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">

                {/* Table heading */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
                    <div className="flex items-center gap-2">
                        {TransactionType.map((item) => (
                            <button
                                key={item.value}
                                onClick={() => setActiveType(item.value)}
                                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                                        activeType === item.value
                                            ? 'bg-brand-light text-brand'
                                            : 'bg-gray-50 text-muted hover:bg-background'
                                    }
                                `}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <button className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted transition-colors hover:bg-background">
                        <Download size={14} />
                        Export CSV
                    </button>
                </div>

                {/* Search and filters */}
                <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full sm:max-w-xs">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                        />
                        <input
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder="Search transactions..."
                            className="w-full rounded-lg border border-border py-2.5 pl-9 pr-3 text-xs text-ink outline-none placeholder:text-muted focus:border-brand"
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">

                        <div className="relative inline-block">
                            <button
                                type="button"
                                onClick={() => setShowFilters(!showFilters)}
                                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-xs text-muted hover:bg-background"
                            >
                                Category
                                <ChevronDown size={13} />
                            </button>

                            {/* Dropdown menu */}
                            {showFilters && (
                                <div className="absolute left-0 top-full z-50 mt-2 w-36 rounded-xl  border border-border bg-white p-2 shadow-lg">
                                    {Categories.map((category) => (
                                        <button
                                            type="button"
                                            key={category}
                                            onClick={()=> {
                                                setActiveCategory(category),
                                                setShowFilters(false)
                                            }}
                                            className="w-full rounded-lg border border-border bg-white px-3 py-2 text-left
                                            text-xs text-muted transition-colors hover:border-brand hover:bg-background hover:text-brand"
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        {/* Date Selector Button */}
                        <div className="relative inline-flex items-center">

                            <button
                                type="button"
                                className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted hover:bg-background"
                            >
                                {selectedDate 
                                    ? new Date(
                                        selectedDate + "T12:00:00"
                                    ).toLocaleDateString("en-GB", {
                                        day: "2-digit",
                                        month: "2-digit",
                                        year: "numeric"
                                    })
                                    : "Selected Date"
                                }

                                <CalendarDays size={14} />
                            </button>

                            {/* Invisible date input */}
                            <input 
                                type="date" 
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                            />
                        </div>
                    </div>
                </div>


                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left">
                        <thead className="bg-background">
                            <tr className="text-[10px] font-medium uppercase tracking-wide text-muted">
                                <th className="px-5 py-3">Transaction</th>
                                <th className="px-4 py-3">Category</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Payment method</th>
                                <th className="px-5 py-3 text-right">Amount(MMK)</th>
                                <th className="px-5 py-3 ">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">
                            {paginatedTransactions.map((transaction) => {
                                const Icon = transaction.icon

                                return (
                                    <tr
                                        key={transaction.id}
                                        className="transition-colors hover:bg-background/70"
                                    >
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${transaction.color}`}>
                                                    <Icon size={17} />
                                                </div>

                                                <span className="text-xs font-semibold text-ink">
                                                {transaction.title}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-4 py-3.5 text-xs text-muted">
                                            {transaction.category}
                                        </td>

                                        <td className="px-4 py-3.5 text-xs text-muted">
                                            {transaction.date}
                                        </td>

                                        <td className="px-4 py-3.5 text-xs text-muted">
                                            {transaction.method}
                                        </td>

                                        <td className={`px-5 py-3.5 text-right text-xs font-semibold ${
                                            transaction.type === 'Income'
                                                ? 'text-brand'
                                                : 'text-ink'
                                            }
                                        `}>
                                            {transaction.type === 'Income' ? '+' : '-'}
                                            {formatAmount(transaction.amount)} MMK
                                        </td>

                                        <td className="px-4 py-4 text-xs flex items-center justify-between">
                                            <Pen size={15} className="text-brand"/>
                                            <Trash size={15} className="text-red-600"/>
                                        </td>
                                    </tr>
                                )
                            })}

                            {filteredTransactions.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-5 py-12 text-center">
                                        <Search size={24} className="mx-auto text-muted" />
                                        <p className="mt-3 text-sm font-medium text-ink">
                                            No transactions found
                                        </p>
                                        <p className="mt-1 text-xs text-muted">
                                            Try changing your search or filters.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Table footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4">
                    <p className="text-[11px] text-muted">
                        Showing {filteredTransactions.length === 0 ? 0 : startIndex + 1}
                        {" - "}
                        {Math.min(startIndex + itemsPerPage, filteredTransactions.length)}
                        {" of "}
                        {filteredTransactions.length} transactions
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="rounded-lg border border-border px-3 py-1.5 text-[11px] text-muted hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>
                        {/* Page numbers */}
                        {Array.from(
                            {length: totalPages},
                            (_, index) => index + 1
                        ).map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`rounded-lg border px-3 py-1.5 text-[11px] transition-colors ${
                                        currentPage === page
                                            ? 'border-brand bg-brand text-white'
                                            : 'border-border text-muted hover:bg-background'
                                    }
                                `}
                            >
                                {page}
                            </button>
                        ))}
                        <button 
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className="rounded-lg border border-border px-3 py-1.5 text-[11px] text-muted hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
                        >
                        Next
                        </button>
                    </div>
                </div>
            </section>

            <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted">
                <p>A clearer picture, one transaction at a time.</p>
                <p>All amounts in Myanmar Kyat (MMK)</p>
            </footer>

            {/* Add Transaction modal - initial UI */}
            {showAddTransaction && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-start justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-ink">
                                    Add transaction
                                </h2>
                                <p className="mt-1 text-xs text-muted">
                                    Record a new income or expense.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowAddTransaction(false)}
                                aria-label="close"
                                className="rounded-lg p-1.5 text-muted hover:bg-background"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <form
                            onSubmit={(event) => {
                                event.preventDefault()
                                setShowAddTransaction(false)
                            }}
                            className="space-y-4"
                        >
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-ink">
                                    Transaction title
                                </label>
                                <input 
                                    placeholder="e.g. Weekly groceries"
                                    className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brand"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-ink">
                                    Amount (MMK)
                                </label>
                                <input
                                    required
                                    type="number"
                                    min="1"
                                    placeholder="85000"
                                    className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brand"
                                />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowAddTransaction(false)}
                                    className="rounded-lg border border-border px-4 py-2.5 text-xs font-medium text-muted hover:bg-background"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-lg bg-brand px-4 py-2.5 text-xs font-medium text-white hover:bg-brand-dark"
                                >
                                    Save transaction
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Transactions