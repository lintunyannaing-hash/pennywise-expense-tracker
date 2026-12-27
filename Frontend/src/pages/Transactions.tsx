import { useState, useEffect, useRef } from "react";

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
} from "lucide-react";
import TransactionModal, { type TransactionFormData } from "../Modal/TransactionsModal";

import { formatCurrency } from "../utils/formatCurrency";
import { type LucideIcon } from "lucide-react";

import {
    fetchTransactions,
    createTransactionApi,
    updateTransactionApi,
    deleteTransactionApi,
    toBackendMethod,
} from "../api/transactionApi";
import {
    toTransactionViews,
    type TransactionView,
} from "../api/transactionMappers";

type TransactionProp = TransactionView;

const getTransactionStyle = (category: string, type: string) => {
    const styles: Record<string, { icon: LucideIcon; color: string }> = {
        Food: { icon: Utensils, color: "bg-orange-50 text-orange-600" },
        Transport: { icon: Car, color: "bg-purple-50 text-purple-600" },
        Shopping: { icon: ShoppingBag, color: "bg-pink-50 text-pink-600" },
        Education: { icon: GraduationCap, color: "bg-indigo-50 text-indigo-600" },
        Bills: { icon: Receipt, color: "bg-blue-50 text-blue-600" },
        Salary: { icon: Wallet, color: "bg-brand-light text-brand" },
        Freelance: { icon: Wallet, color: "bg-brand-light text-brand" },
        Business: { icon: Wallet, color: "bg-brand-light text-brand" },
        Investment: { icon: Wallet, color: "bg-brand-light text-brand" },
        Other: { icon: MoreHorizontal, color: "bg-gray-100 text-gray-600" },
    };

    return (
        styles[category] ?? {
            icon: MoreHorizontal,
            color:
                type === "income"
                    ? "bg-brand-light text-brand"
                    : "bg-gray-100 text-gray-600",
        }
    );
};

const Categories = [
    "All categories",
    "Food",
    "Transport",
    "Shopping",
    "Education",
    "Bills",
    "Other",
    "Salary",
    "Freelance",
    "Business",
    "Investment",
];

const TransactionType = [
    { label: "All transaction", value: "All" },
    { label: "Income", value: "income" },
    { label: "Expenses", value: "expense" },
];

const Transactions = () => {
    const dateInputRef = useRef<HTMLInputElement>(null);

    const [activeType, setActiveType] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All categories");
    const [showFilters, setShowFilters] = useState(false);

    const [showAddTransaction, setShowAddTransaction] = useState(false);
    const [editTransaction, setEditTransaction] = useState(false);

    const [transactionData, setTransactionData] = useState<TransactionProp[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);

    const [selectedTransaction, setSelectedTransaction] =
        useState<TransactionProp | null>(null);

    const loadTransactions = () => {
        setLoading(true);
        setError(null);
        fetchTransactions()
            .then((list) => setTransactionData(toTransactionViews(list)))
            .catch((e) =>
                setError(e instanceof Error ? e.message : "Failed to load transactions")
            )
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadTransactions();
    }, []);

    const totalIncome = transactionData
        .filter((d) => d.type === "income")
        .reduce((sum, k) => sum + k.amount, 0);

    const totalExpense = transactionData
        .filter((d) => d.type === "expense")
        .reduce((sum, k) => sum + k.amount, 0);

    const NetCashFlow = totalIncome - totalExpense;

    const handleAddTransaction = async (transaction: TransactionFormData) => {
        try {
            setSaving(true);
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
            loadTransactions();
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to create transaction");
        } finally {
            setSaving(false);
        }
    };

    const handleUpdateTransaction = async (transaction: TransactionFormData) => {
        if (!selectedTransaction) return;
        try {
            setSaving(true);
            await updateTransactionApi(selectedTransaction.id, {
                title: transaction.title,
                amount: transaction.amount,
                type: transaction.type,
                category: transaction.category,
                date: transaction.date,
                method: toBackendMethod(transaction.paymentMethod),
                note: transaction.note,
            });
            setSelectedTransaction(null);
            setEditTransaction(false);
            loadTransactions();
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to update transaction");
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteTransaction = async (id: string) => {
        try {
            setSaving(true);
            await deleteTransactionApi(id);
            loadTransactions();
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to delete transaction");
        } finally {
            setSaving(false);
        }
    };

    const [selectedDate, setSelectedDate] = useState("");
    const getCurrentDate = (): string => {
        const today = new Date();
        return today.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };

    const filteredTransactions = transactionData.filter((transaction) => {
        const matchType = activeType === "All" || transaction.type === activeType;

        const matchCategory =
            activeCategory === "All categories" ||
            transaction.category === activeCategory;

        const matchSearch =
            transaction.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            transaction.category.toLowerCase().includes(searchQuery.toLowerCase());

        const matchDate = !selectedDate || transaction.date === selectedDate;

        return matchType && matchCategory && matchSearch && matchDate;
    });

    const itemsPerPage = 5;
    const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
    const [currentPage, setCurrentPage] = useState(1);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedTransactions = filteredTransactions.slice(
        startIndex,
        startIndex + itemsPerPage
    );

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
        <div className="mx-auto max-w-[1400px] p-4 sm:p-8">
            {/* Page heading */}
            <div className="mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                        Your Transactions
                    </h1>
                    <p className="mt-2 text-xs text-muted sm:text-sm">
                        Keep track of where your money comes from and where it goes.
                    </p>
                </div>

                <button
                    onClick={() => setShowAddTransaction(true)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
                >
                    <Plus size={17} /> Add Transaction
                </button>
            </div>

            {error && (
                <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
                    <span>{error}</span>
                    <button
                        onClick={loadTransactions}
                        className="shrink-0 font-semibold underline hover:text-red-700"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Summary cards */}
            <section className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <article className="rounded-xl border border-border bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted">Income this month</p>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-brand">
                            <ArrowDownLeft size={18} />
                        </div>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-brand sm:text-2xl">
                        {formatCurrency(totalIncome)}{" "}
                        <span className="text-xs font-normal text-muted">MMK</span>
                    </h2>
                </article>

                <article className="rounded-xl border border-border bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted">Expenses this month</p>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500">
                            <ArrowUpRight size={18} />
                        </div>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-red-500 sm:text-2xl">
                        {formatCurrency(totalExpense)}{" "}
                        <span className="text-xs font-normal text-muted">MMK</span>
                    </h2>
                </article>

                <article className="rounded-xl border border-border bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted">Net Cash flow</p>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <Wallet size={18} />
                        </div>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-ink sm:text-2xl">
                        {formatCurrency(NetCashFlow)}{" "}
                        <span className="text-xs font-normal text-muted">MMK</span>
                    </h2>
                </article>
            </section>

            {/* Transactions table */}
            <section className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                {/* Table heading */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-2">
                        {TransactionType.map((item) => (
                            <button
                                key={item.value}
                                onClick={() => setActiveType(item.value)}
                                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                                    activeType === item.value
                                        ? "bg-brand-light text-brand"
                                        : "bg-gray-50 text-muted hover:bg-background"
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <button className="hidden items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted transition-colors hover:bg-background sm:inline-flex">
                        <Download size={14} /> Export CSV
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
                                className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted hover:bg-background sm:px-4"
                            >
                                Category <ChevronDown size={13} />
                            </button>

                            {showFilters && (
                                <div className="absolute left-0 top-full z-50 mt-2 w-36 rounded-xl border border-border bg-white p-2 shadow-lg">
                                    {Categories.map((category) => (
                                        <button
                                            type="button"
                                            key={category}
                                            onClick={() => {
                                                setActiveCategory(category);
                                                setShowFilters(false);
                                            }}
                                            className="w-full rounded-lg border border-border bg-white px-3 py-2 text-left text-xs text-muted transition-colors hover:border-brand hover:bg-background hover:text-brand"
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="relative inline-flex items-center">
                            <button
                                type="button"
                                onClick={() => {
                                    const input = dateInputRef.current;
                                    if (!input) return;

                                    if (typeof input.showPicker === "function") {
                                        try {
                                            input.showPicker();
                                            return;
                                        } catch {
                                            // fall through
                                        }
                                    }
                                    input.focus();
                                    input.click();
                                }}
                                className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted hover:bg-background"
                            >
                                {selectedDate
                                    ? new Date(
                                        selectedDate + "T12:00:00"
                                    ).toLocaleDateString("en-GB", {
                                        day: "2-digit",
                                        month: "2-digit",
                                        year: "numeric",
                                    })
                                    : "All dates"}
                                <CalendarDays size={14} />
                            </button>
                            <input
                                ref={dateInputRef}
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                tabIndex={-1}
                                className="sr-only"
                            />
                        </div>

                        {selectedDate && (
                            <button
                                type="button"
                                onClick={() => setSelectedDate("")}
                                className="rounded-lg border border-border px-2 py-2 text-xs text-muted hover:bg-background"
                                aria-label="Clear date filter"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                </div>

                {/* Mobile card list (sm and below) */}
                <div className="divide-y divide-border sm:hidden">
                    {loading ? (
                        <div className="px-5 py-12 text-center">
                            <div className="mx-auto h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                            <p className="mt-3 text-xs text-muted">Loading transactions…</p>
                        </div>
                    ) : paginatedTransactions.length === 0 ? (
                        <div className="px-5 py-12 text-center">
                            <Search size={24} className="mx-auto text-muted" />
                            <p className="mt-3 text-sm font-medium text-ink">
                                No transactions found
                            </p>
                            <p className="mt-1 text-xs text-muted">
                                Try changing your search or filters.
                            </p>
                        </div>
                    ) : (
                        paginatedTransactions.map((transaction) => {
                            const Icon = transaction.icon;
                            return (
                                <div
                                    key={transaction.id}
                                    className="flex items-start gap-3 px-4 py-3.5"
                                >
                                    <div
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${transaction.color}`}
                                    >
                                        <Icon size={17} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-start justify-between gap-2">
                                            <p className="truncate text-xs font-semibold text-ink">
                                                {transaction.title}
                                            </p>
                                            <p
                                                className={`shrink-0 text-xs font-semibold ${
                                                    transaction.type === "income"
                                                        ? "text-brand"
                                                        : "text-ink"
                                                }`}
                                            >
                                                {transaction.type === "income" ? "+" : "-"}
                                                {formatCurrency(transaction.amount)} MMK
                                            </p>
                                        </div>
                                        <p className="mt-1 text-[10px] text-muted">
                                            {transaction.category} · {transaction.method} ·{" "}
                                            {new Date(
                                                transaction.date + "T12:00:00"
                                            ).toLocaleDateString("en-GB", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 flex-col gap-2">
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
                                            disabled={saving}
                                            onClick={() =>
                                                handleDeleteTransaction(transaction.id)
                                            }
                                            className="text-red-600 hover:text-red-700 disabled:opacity-40"
                                        >
                                            <Trash size={15} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Desktop table */}
                <div className="hidden overflow-x-auto sm:block">
                    <table className="w-full min-w-[720px] text-left">
                        <thead className="bg-background">
                            <tr className="text-[10px] font-medium uppercase tracking-wide text-muted">
                                <th className="px-5 py-3">Transaction</th>
                                <th className="px-4 py-3">Category</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Payment method</th>
                                <th className="px-5 py-3 text-right">Amount(MMK)</th>
                                <th className="px-5 py-3">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-5 py-12 text-center">
                                        <div className="mx-auto h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                                        <p className="mt-3 text-xs text-muted">
                                            Loading transactions…
                                        </p>
                                    </td>
                                </tr>
                            ) : paginatedTransactions.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-5 py-12 text-center">
                                        <Search size={24} className="mx-auto text-muted" />
                                        <p className="mt-3 text-sm font-medium text-ink">
                                            No transactions found
                                        </p>
                                        <p className="mt-1 text-xs text-muted">
                                            Try changing your search or filters.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                paginatedTransactions.map((transaction) => {
                                    const Icon = transaction.icon;
                                    return (
                                        <tr
                                            key={transaction.id}
                                            className="transition-colors hover:bg-background/70"
                                        >
                                            <td className="px-5 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${transaction.color}`}
                                                    >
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
                                                    year: "numeric",
                                                })}
                                            </td>

                                            <td className="px-4 py-3.5 text-xs text-muted">
                                                {transaction.method}
                                            </td>

                                            <td
                                                className={`px-5 py-3.5 text-right text-xs font-semibold ${
                                                    transaction.type === "income"
                                                        ? "text-brand"
                                                        : "text-ink"
                                                }`}
                                            >
                                                {transaction.type === "income" ? "+" : "-"}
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
                                                        disabled={saving}
                                                        onClick={() =>
                                                            handleDeleteTransaction(transaction.id)
                                                        }
                                                        className="text-red-600 hover:text-red-700 disabled:opacity-40"
                                                    >
                                                        <Trash size={15} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Table footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-4 sm:px-5">
                    <p className="text-[11px] text-muted">
                        Showing {filteredTransactions.length === 0 ? 0 : startIndex + 1}
                        {" - "}
                        {Math.min(startIndex + itemsPerPage, filteredTransactions.length)}
                        {" of "}
                        {filteredTransactions.length} transactions
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="rounded-lg border border-border px-3 py-1.5 text-[11px] text-muted hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>
                        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                            (page) => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`rounded-lg border px-3 py-1.5 text-[11px] transition-colors ${
                                        currentPage === page
                                            ? "border-brand bg-brand text-white"
                                            : "border-border text-muted hover:bg-background"
                                    }`}
                                >
                                    {page}
                                </button>
                            )
                        )}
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

            {showAddTransaction && (
                <TransactionModal
                    showAddTransaction={showAddTransaction}
                    setShowAddTransaction={setShowAddTransaction}
                    onSave={handleAddTransaction}
                />
            )}

            {editTransaction && selectedTransaction && (
                <TransactionModal
                    showAddTransaction={editTransaction}
                    setShowAddTransaction={setEditTransaction}
                    initialTransaction={{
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
    );
};

export default Transactions;