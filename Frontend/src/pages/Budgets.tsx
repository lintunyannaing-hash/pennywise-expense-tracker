import { ShoppingBag, Pencil, Plus, AlertTriangle, Info, Trash } from "lucide-react";

import { useState, useEffect } from "react";
import BudgetModal, { type BudgetFormData } from "../Modal/BudgetModal";

import type { Transaction } from "../type";

import { formatCurrency } from "../utils/formatCurrency";
import ReviewBudget from "../Modal/ReviewBudget";

import { fetchBudgets, createBudgetApi, updateBudgetApi, deleteBudgetApi } from "../api/budgetApi";
import { toBudgetViews, type BudgetView } from "../api/budgetMappers";
import { fetchTransactions } from "../api/transactionApi";
import { toTransactionViews } from "../api/transactionMappers";

// GET Current Month
import { useMonth } from "../context/MonthContext";

type BudgetProp = BudgetView;



const Budgets = () => {

    // Get current month
    const { selectedMonth } = useMonth();
    const monthLabel = new Date(selectedMonth + "-15T12:00:00").toLocaleDateString(
        "en-US",
        { month: "long", year: "numeric" }
    );

    const [showAddBudget, setShowAddBudget] = useState(false);
    const [reviewBudget, setReviewBudget] = useState(false);
    const [editBudget, setEditBudget] = useState(false);

    const [budgetCategories, setBudgetCategories] = useState<BudgetProp[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [, setSaving] = useState(false);

    const [selectedBudget, setSelectedBudget] = useState<BudgetProp | null>(null);

    const loadBudgets = () => {
        setLoading(true);
        setError(null);
        fetchBudgets()
            .then((list) => setBudgetCategories(toBudgetViews(list)))
            .catch((e) =>
                setError(e instanceof Error ? e.message : "Failed to load budgets")
            )
            .finally(() => setLoading(false));
    };

    const loadTransactions = () => {
        fetchTransactions()
            .then((list) => setTransactions(toTransactionViews(list)))
            .catch(() => {});
    };

    useEffect(() => {
        loadBudgets();
        loadTransactions();
    }, []);

    // Current-month filter (BudgetView.date is "YYYY-MM-DD" or undefined)
    // const now  = new Date();
    // const currentMonthPrefix = `${now.getFullYear()}-${String(
    //     now.getMonth() + 1
    // ).padStart(2, "0")}`;

    const currentMonthBudgets = budgetCategories.filter(
        (budget) => !budget.date || budget.date.startsWith(selectedMonth)
    );

    const bigExpense = currentMonthBudgets.filter((item) => item.spent > item.limit);
    const totalBudget = currentMonthBudgets.reduce((t, c) => t + c.limit, 0);
    const totalSpent = currentMonthBudgets.reduce((t, c) => t + c.spent, 0);
    const remaining = totalBudget - totalSpent;
    const overallPercentage =
        totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

    const handleAddBudget = async (budget: BudgetFormData) => {
        try {
            setSaving(true);
            await createBudgetApi({
                title: budget.title,
                limit: budget.limit,
                date: budget.date,
                note: budget.note,
            });
            setShowAddBudget(false);
            loadBudgets();
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to create budget");
        } finally {
            setSaving(false);
        }
    };

    const handleUpdateBudget = async (budget: BudgetFormData) => {
        if (!selectedBudget) return;
        try {
            setSaving(true);
            await updateBudgetApi(selectedBudget.id, {
                title: budget.title,
                limit: budget.limit,
                date: budget.date,
                note: budget.note,
            });
            setSelectedBudget(null);
            setEditBudget(false);
            loadBudgets();
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to update budget");
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteBudget = async (id: string) => {
        if (!window.confirm("Delete this budget? This can't be undone.")) return;
        try {
            setSaving(true);
            await deleteBudgetApi(id);
            setSelectedBudget(null);
            loadBudgets();
        } catch (e) {
            setError(e instanceof Error ? e.message : "Failed to delete budget");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="mx-auto max-w-[1400px] p-4 sm:p-8">
                <div className="mb-5 h-40 animate-pulse rounded-xl border border-border bg-white" />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-44 animate-pulse rounded-xl border border-border bg-white"
                        />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-[1400px] p-4 sm:p-8">
            {/* Page heading */}
            <div className="mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                        Give every kyat a purpose.
                    </h1>
                    <p className="mt-2 text-xs text-muted sm:text-sm">
                        {`Set a little aside for the things that matter this ${monthLabel}.`}
                    </p>
                </div>

                <button
                    onClick={() => setShowAddBudget(true)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
                >
                    <Plus size={17} /> Add Budget
                </button>
            </div>

            {/* Error banner */}
            {error && (
                <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
                    <span>{error}</span>
                    <button
                        onClick={() => {
                            setError(null);
                            loadBudgets();
                        }}
                        className="shrink-0 font-semibold underline hover:text-red-700"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Empty state */}
            {currentMonthBudgets.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-white p-8 text-center sm:p-12">
                    <ShoppingBag size={30} className="text-muted" />
                    <p className="mt-3 text-sm font-semibold text-ink">No budgets yet</p>
                    <p className="mt-1 text-xs text-muted">
                        Create a monthly budget per category to start tracking.
                    </p>
                    <button
                        onClick={() => setShowAddBudget(true)}
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-dark sm:w-auto"
                    >
                        <Plus size={17} /> Add Budget
                    </button>
                </div>
            ) : (
                <>
                    {/* Monthly budget overview */}
                    <section className="mb-5 rounded-xl border border-border bg-white p-4 shadow-sm sm:p-5">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-sm font-semibold text-ink">
                                {`${monthLabel} budget`}
                            </h2>
                            <p className="text-[10px] text-muted">
                                Monthly limit · {formatCurrency(totalBudget)} MMK
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
                            <div>
                                <p className="text-xs text-muted">Total budget</p>
                                <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink">
                                    {formatCurrency(totalBudget)}
                                    <span className="ml-1 text-[10px] font-normal text-muted">
                                        MMK
                                    </span>
                                </h3>
                            </div>
                            <div>
                                <p className="text-xs text-muted">Total Spent</p>
                                <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink">
                                    {formatCurrency(totalSpent)}
                                    <span className="ml-1 text-[10px] font-normal text-muted">
                                        MMK
                                    </span>
                                </h3>
                            </div>
                            <div>
                                <p className="text-xs text-muted">Remaining</p>
                                <h3
                                    className={`mt-1 text-2xl font-bold tracking-tight ${
                                        remaining >= 0 ? "text-brand" : "text-red-600"
                                    }`}
                                >
                                    {formatCurrency(Math.abs(remaining))}
                                    <span className="ml-1 text-[10px] font-normal text-muted">
                                        MMK
                                    </span>
                                </h3>
                            </div>
                        </div>

                        <div className="mt-5">
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-background">
                                <div
                                    className={`h-full rounded-full ${
                                        remaining < 0 ? "bg-red-500" : "bg-brand"
                                    }`}
                                    style={{ width: `${Math.min(overallPercentage, 100)}%` }}
                                />
                            </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                            <span className="text-muted">
                                {overallPercentage}% of your monthly budget used
                            </span>
                            <span
                                className={`font-medium ${
                                    remaining >= 0 ? "text-brand" : "text-red-600"
                                }`}
                            >
                                {remaining >= 0
                                    ? `${100 - overallPercentage}% left to spend`
                                    : "Monthly budget exceeded"}
                            </span>
                        </div>
                    </section>

                    {/* Warning banners */}
                    {bigExpense.map((item) => {
                        const exceed = Number(item.spent - item.limit);
                        return (
                            <div
                                key={item.id}
                                className={`mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg px-4 py-4 ${
                                    exceed > 0 ? "bg-red-50" : "bg-brand-light"
                                }`}
                            >
                                {exceed > 0 ? (
                                    <div className="flex items-center gap-2">
                                        <AlertTriangle
                                            size={15}
                                            className="shrink-0 text-red-500"
                                        />
                                        <p className="text-xs text-red-600">
                                            {item.name} is {formatCurrency(exceed)} over budget. A
                                            small adjustment can help next month.
                                        </p>
                                    </div>
                                ) : (
                                    <p className="text-xs text-brand">
                                        Everything will be under schedule.
                                    </p>
                                )}

                                <button
                                    className={`shrink-0 text-xs font-semibold hover:underline ${
                                        exceed > 0 ? "text-red-600" : "text-brand"
                                    }`}
                                    onClick={() => {
                                        setSelectedBudget(item);
                                        setReviewBudget(true);
                                    }}
                                >
                                    Review budget →
                                </button>
                            </div>
                        );
                    })}

                    {/* Category cards */}
                    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {currentMonthBudgets.map((category) => {
                            const Icon = category.icon;
                            const percentage =
                                category.limit > 0
                                    ? Math.round((category.spent / category.limit) * 100)
                                    : 0;
                            const remainingAmount = category.limit - category.spent;
                            const isOverBudget = remainingAmount < 0;
                            const isApproaching = percentage >= 85 && percentage <= 100;

                            const progressColor = isOverBudget
                                ? "bg-red-500"
                                : isApproaching
                                ? "bg-amber-600"
                                : "bg-brand";
                            const statusColor = isOverBudget
                                ? "bg-red-50 text-red-600"
                                : isApproaching
                                ? "bg-amber-50 text-amber-700"
                                : "bg-brand-light text-brand";
                            const statusText = isOverBudget
                                ? "Over budget"
                                : isApproaching
                                ? "Approaching limit"
                                : category.spent === 0
                                ? "Ready when you are"
                                : "On track";

                            return (
                                <article
                                    key={category.id}
                                    className="rounded-xl border border-border bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`flex h-9 w-9 items-center justify-center rounded-lg ${statusColor}`}
                                            >
                                                <Icon size={18} />
                                            </div>
                                            <h3 className="text-sm font-semibold text-ink">
                                                {category.name}
                                            </h3>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => {
                                                    setSelectedBudget(category);
                                                    setEditBudget(true);
                                                }}
                                                className="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-brand"
                                            >
                                                <Pencil size={12} /> Edit
                                            </button>

                                            <button
                                                onClick={() => handleDeleteBudget(category.id)}
                                                aria-label={`Delete ${category.name} budget`}
                                                className="text-red-500 transition-colors hover:text-red-700"
                                            >
                                                <Trash size={13} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex flex-wrap items-baseline gap-2">
                                        <h2 className="text-xl font-bold tracking-tight text-ink">
                                            {formatCurrency(category.spent)}
                                        </h2>
                                        <span className="text-[10px] text-muted">
                                            / {formatCurrency(category.limit)} MMK
                                        </span>
                                    </div>

                                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-background">
                                        <div
                                            className={`h-full rounded-full transition-all ${progressColor}`}
                                            style={{ width: `${Math.min(percentage, 100)}%` }}
                                        />
                                    </div>

                                    <div className="mt-2 flex items-center justify-between gap-2 text-[10px]">
                                        <span className="text-muted">{percentage}% used</span>
                                        <span
                                            className={`text-right ${
                                                isOverBudget ? "text-red-600" : "text-brand"
                                            }`}
                                        >
                                            {isOverBudget
                                                ? `${formatCurrency(
                                                    Math.abs(remainingAmount)
                                                )} MMK over budget`
                                                : `${formatCurrency(remainingAmount)} MMK left`}
                                        </span>
                                    </div>

                                    <div className="mt-3 flex flex-row items-center justify-between gap-3">
                                        <span
                                            className={`inline-flex rounded-md px-2 py-1 text-[10px] font-medium ${statusColor}`}
                                        >
                                            {statusText}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedBudget(category);
                                                setReviewBudget(true);
                                            }}
                                            className="rounded-lg bg-brand-light p-2 text-xs font-medium text-muted transition-colors hover:bg-brand-dark hover:text-brand"
                                        >
                                            Review
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </section>
                </>
            )}

            <footer className="mt-5 flex items-center gap-2 text-[10px] text-muted">
                <Info size={13} />
                <p>
                    Budgets reset each month. Your transaction history stays right where it is.
                </p>
            </footer>

            {showAddBudget && (
                <BudgetModal
                    showAddBudget={showAddBudget}
                    setShowAddBudget={setShowAddBudget}
                    onSave={handleAddBudget}
                />
            )}

            {editBudget && selectedBudget && (
                <BudgetModal
                    showAddBudget={editBudget}
                    setShowAddBudget={setEditBudget}
                    initialBudget={{
                        title: selectedBudget.name,
                        limit: selectedBudget.limit,
                        date: selectedBudget.date ?? "",
                        note: selectedBudget.note ?? "",
                    }}
                    onSave={handleUpdateBudget}
                />
            )}

            {reviewBudget && selectedBudget && (
                <ReviewBudget
                    budget={selectedBudget}
                    transactions={transactions}
                    onClose={() => setReviewBudget(false)}
                    onEdit={() => {
                        setReviewBudget(false);
                        setEditBudget(true);
                    }}
                />
            )}
        </div>
    );
};

export default Budgets;