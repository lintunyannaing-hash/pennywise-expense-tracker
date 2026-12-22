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
    Pen,
    Trash,
    MoreHorizontal,
} from 'lucide-react'
import TransactionModal, { type TransactionFormData} from "../Modal/TransactionsModal";

import type {
    Transaction
} from "../type";

import { formatCurrency } from "../utils/formatCurrency";

interface TransactionProp extends Transaction{
    color: string;
    note: string;
};

// Sample transaction data for the UI
const initialTransactionData: TransactionProp[] = [
    {
        id: '1',
        title: 'Weekly groceries',
        category: 'Food',
        date: 'November 28, 2026',
        method: 'KBZPay',
        amount: 85000,
        type: 'expense',
        icon: Utensils,
        color: 'bg-orange-50 text-orange-600',
        note: ""
    },
    {
        id: '2',
        title: 'Freelance design',
        category: 'Salary',
        date: 'November 27, 2026',
        method: 'Bank Transfer',
        amount: 350000,
        type: 'income',
        icon: Wallet,
        color: 'bg-brand-light text-brand',
        note: ""
    },
    {
        id: '3',
        title: 'Internet bill',
        category: 'Bills',
        date: 'November 26, 2026',
        method: 'KBZPay',
        amount: 45000,
        type: 'expense',
        icon: Receipt,
        color: 'bg-blue-50 text-blue-600',
        note: ""
    },
    {
        id: '4',
        title: 'Grab ride',
        category: 'Transport',
        date: 'November 25, 2026',
        method: 'Cash',
        amount: 8500,
        type: 'expense',
        icon: Car,
        color: 'bg-purple-50 text-purple-600',
        note: ""
    },
    {
        id: '5',
        title: 'Online course',
        category: 'Education',
        date: 'November 23, 2026',
        method: 'KBZPay',
        amount: 65000,
        type: 'expense',
        icon: GraduationCap,
        color: 'bg-indigo-50 text-indigo-600',
        note: ""
    },
    {
        id: '6',
        title: 'New headphones',
        category: 'Shopping',
        date: 'November 21, 2026',
        method: 'Cash',
        amount: 120000,
        type: 'expense',
        icon: ShoppingBag,
        color: 'bg-pink-50 text-pink-600',
        note: ""
    },
    {
        id: '7',
        title: 'Project payment',
        category: 'Salary',
        date: 'November 19, 2026',
        method: 'Bank Transfer',
        amount: 500000,
        type: 'income',
        icon: Wallet,
        color: 'bg-brand-light text-brand',
        note: ""
    },
];

import { type LucideIcon } from "lucide-react";
const getTransactionStyle = (category: string, type: string) => {
    const styles: Record<string, { icon: LucideIcon; color: string }> = {
        Food: {
            icon: Utensils,
            color: 'bg-orange-50 text-orange-600',
        },
        Transport: {
            icon: Car,
            color: 'bg-purple-50 text-purple-600',
        },
        Shopping: {
            icon: ShoppingBag,
            color: 'bg-pink-50 text-pink-600',
        },
        Education: {
            icon: GraduationCap,
            color: 'bg-indigo-50 text-indigo-600',
        },
        Bills: {
            icon: Receipt,
            color: 'bg-blue-50 text-blue-600',
        },
        Salary: {
            icon: Wallet,
            color: 'bg-brand-light text-brand',
        },
        Freelance: {
            icon: Wallet,
            color: 'bg-brand-light text-brand',
        },
        Business: {
            icon: Wallet,
            color: 'bg-brand-light text-brand',
        },
        Investment: {
            icon: Wallet,
            color: 'bg-brand-light text-brand',
        },
        Other: {
            icon: MoreHorizontal,
            color: 'bg-gray-100 text-gray-600',
        },
    };

    return styles[category] ?? {
        icon: MoreHorizontal,
        color: type === 'income'
            ? 'bg-brand-light text-brand'
            : 'bg-gray-100 text-gray-600',
    };
};

const Categories = [
    'All categories',
    'Food',
    'Transport',
    'Shopping',
    'Education',
    'Bills',
    'Other',
    'Salary',
    'Freelance',
    'Business',
    'Investment',
];

const TransactionType = [
    {label: 'All transaction', value: 'All'},
    {label: 'Income', value: 'income'},
    {label: 'Expenses', value: 'expense'},
];


const Transactions = () => {

    const [activeType, setActiveType] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All categories');
    const [showFilters, setShowFilters] = useState(false);
    // Add Transaction Modal
    const [showAddTransaction, setShowAddTransaction] = useState(false);
    // Edit Transaction Modal
    const [editTransaction, setEditTransaction] = useState(false);

    const [transactionData, setTransactionData] = 
        useState<TransactionProp[]>(initialTransactionData)
    ;

    // Select transaction for Editing
    const [selectedTransaction, setSelectedTransaction] = 
        useState<TransactionProp | null>(null)
    ;

    // Total Income
    const totalIncome = transactionData
        .filter(d => d.type === 'income')
        .reduce((total, k) => total + k.amount, 0)
    ;

    // Total Expense
    const totalExpense = transactionData
        .filter(d => d.type === 'expense')
        .reduce((total, k) => total + k.amount, 0)
    ;

    const NetCashFlow = totalIncome - totalExpense;

    // Add Transaction Section
    const handleAddTransaction = (transaction: TransactionFormData) => {
        const style = getTransactionStyle(
            transaction.category,
            transaction.type
        )
        const newTransaction: TransactionProp = {
            id: crypto.randomUUID(),
            title: transaction.title,
            category: transaction.category,
            date: transaction.date,
            method: transaction.paymentMethod,
            amount: transaction.amount,
            type: transaction.type,
            icon: style.icon,
            color: style.color,
            note: transaction.note,
        };

        setTransactionData((prev) => [...prev, newTransaction]);

        setShowAddTransaction(false);
    };

    // Update Transaction Section
    const handleUpdateTransaction = (transaction: TransactionFormData) => {
        if(!selectedTransaction) return;

        const style = getTransactionStyle(
            transaction.category,
            transaction.type
        );

        const updatedTransaction: TransactionProp = {
            ...selectedTransaction,
            title: transaction.title,
            category: transaction.category,
            date: transaction.date,
            method: transaction.paymentMethod,
            amount: transaction.amount,
            type: transaction.type,
            note: transaction.note,
            icon: style.icon,
            color: style.color
        };

        setTransactionData(prev => 
            prev.map(item => 
                item.id === selectedTransaction.id
                    ? updatedTransaction
                    : item
            )
        );

        setSelectedTransaction(null);
        setEditTransaction(false);
    }


    const [selectedDate, setSelectedDate] = useState("");
    // get current date
    const getCurrentDate = (): string => {
        const today = new Date();

        const formattedDate = today.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        });

        return `${formattedDate}`;
    };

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
    }, [activeType, activeCategory, searchQuery, selectedDate]);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }

        if (totalPages === 0 && currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [currentPage, totalPages]);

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
                    <h2 className="mt-3 text-2xl font-bold text-brand">
                        {formatCurrency(totalIncome)} <span className="text-xs font-normal text-muted">MMK</span>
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
                        {formatCurrency(totalExpense)} <span className="text-xs font-normal text-muted">MMK</span>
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
                        {formatCurrency(NetCashFlow)} <span className="text-xs font-normal text-muted">MMK</span>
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
                                    : getCurrentDate()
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
                                            {new Date(
                                                transaction.date + "T12:00:00"
                                            ).toLocaleDateString("en-GB", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric"
                                            })}
                                        </td>

                                        <td className="px-4 py-3.5 text-xs text-muted">
                                            {transaction.method}
                                        </td>

                                        <td className={`px-5 py-3.5 text-right text-xs font-semibold ${
                                            transaction.type === 'income'
                                                ? 'text-brand'
                                                : 'text-ink'
                                            }
                                        `}>
                                            {transaction.type === 'income' ? '+' : '-'}
                                            {formatCurrency(transaction.amount)} MMK
                                        </td>

                                        <td className="px-4 py-4">
                                            <div className="flex items-center justify-center gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedTransaction(transaction);
                                                        setEditTransaction(true);
                                                    }}
                                                    aria-label={`Edit ${transaction.title}`}
                                                    className="text-brand hover:text-brand-dark"
                                                >
                                                    <Pen size={15} />
                                                </button>

                                                <button
                                                    type="button"
                                                    aria-label={`Delete ${transaction.title}`}
                                                    onClick={() => {
                                                        setTransactionData(prev =>
                                                            prev.filter(item => item.id !== transaction.id)
                                                        );
                                                    }}
                                                    className="text-red-600 hover:text-red-700"
                                                >
                                                    <Trash size={15} />
                                                </button>
                                            </div>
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

            {/* Add Transaction modal */}
            {showAddTransaction && (
                <TransactionModal
                    showAddTransaction={showAddTransaction}
                    setShowAddTransaction={setShowAddTransaction}
                    onSave={handleAddTransaction}
                />
            )}

            {/* Edit Transaction Modal */}
            {editTransaction && selectedTransaction && (
                <TransactionModal
                    showAddTransaction={editTransaction}
                    setShowAddTransaction={setEditTransaction}
                    initialTransaction = {{
                        type: selectedTransaction.type,
                        title: selectedTransaction.title,
                        amount: selectedTransaction.amount,
                        category: selectedTransaction.category,
                        date: selectedTransaction.date,
                        paymentMethod: selectedTransaction.method,
                        note: selectedTransaction.note,
                    }}
                    onSave={handleUpdateTransaction}
                />
            )}
        </div>
    )
}

export default Transactions