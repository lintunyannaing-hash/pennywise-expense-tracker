import { Link } from "react-router"
import {
    X,
    AlertTriangle,
    CheckCircle2,
    Lightbulb,
    ReceiptText,
    Pencil,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { Budget, Transaction } from "../type";

import { formatCurrency } from "../utils/formatCurrency";

interface ReviewBudgetProps {
    budget: Budget & {
        icon: LucideIcon;
    };
    onClose: () => void;
    onEdit: () => void;
    transactions?: Transaction[];
}

const ReviewBudget = ({
    budget,
    onClose,
    onEdit,
    transactions = [],
}: ReviewBudgetProps) => {

    // Calculate budget information
    const percentage = budget.limit > 0
        ? Math.round((budget.spent / budget.limit) * 100)
        : 0;

    const remaining = budget.limit - budget.spent;

    const isOverBudget = remaining < 0;
    const isApproaching = percentage >= 85 && !isOverBudget;

    const Icon = budget.icon;

    // Budget status
    const status = isOverBudget
        ? "Over budget"
        : isApproaching
            ? "Approaching limit"
            : budget.spent === 0
                ? "Ready when you are"
                : "On track";

    const statusColor = isOverBudget
        ? "bg-red-50 text-red-600"
        : isApproaching
            ? "bg-amber-50 text-amber-700"
            : "bg-brand-light text-brand";

    // Recent transactions belonging to this budget category
    const recentTransactions = transactions
        .filter(transaction =>
            transaction.category.toLowerCase() === budget.name.toLowerCase() &&
            transaction.type === "expense"
        )
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 3);

    const formatDate = (date: string) => {
        return new Date(date + "T12:00:00").toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );
    };

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
        >
            <div
                onClick={event => event.stopPropagation()}
                className="max-h-[90vh] w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl sm:p-6"
            >

                {/* Modal heading */}
                <div className="mb-6 flex items-start justify-between">

                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand">
                            <Icon size={21} />
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-ink">
                                Budget Details
                            </h2>

                            <p className="mt-1 text-xs text-muted">
                                See how your budget is doing this month.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close budget details"
                        className="rounded-lg p-1.5 text-muted transition-colors hover:bg-background"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Budget name and status */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-xl font-bold text-ink">
                                {budget.name}
                            </h3>

                            <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${statusColor}`}>
                                {status}
                            </span>
                        </div>

                        <p className="mt-1 text-xs text-muted">
                            Monthly budget
                        </p>
                    </div>

                    <div className="text-right">
                        <h3 className={`text-2xl font-bold ${
                            isOverBudget ? "text-red-500" : "text-ink"
                        }`}>
                            {percentage}%
                        </h3>

                        <p className="text-[10px] text-muted">
                            of limit used
                        </p>
                    </div>
                </div>

                {/* Progress bar */}
                <div className="mb-5">
                    <div className="h-2.5 overflow-hidden rounded-full bg-background">
                        <div
                            className={`h-full rounded-full transition-all ${
                                isOverBudget
                                    ? "bg-red-500"
                                    : isApproaching
                                        ? "bg-amber-500"
                                        : "bg-brand"
                            }`}
                            style={{
                                width: `${Math.min(percentage, 100)}%`,
                            }}
                        />
                    </div>
                </div>

                {/* Spending summary */}
                <div className="mb-5 grid grid-cols-3 gap-3 border-b border-border pb-5">

                    <div>
                        <p className="text-[10px] text-muted">
                            Spent
                        </p>

                        <p className="mt-1 text-sm font-bold text-ink">
                            {formatCurrency(budget.spent)}
                        </p>

                        <span className="text-[10px] text-muted">
                            MMK
                        </span>
                    </div>

                    <div className="border-x border-border px-3">
                        <p className="text-[10px] text-muted">
                            Limit
                        </p>

                        <p className="mt-1 text-sm font-bold text-ink">
                            {formatCurrency(budget.limit)}
                        </p>

                        <span className="text-[10px] text-muted">
                            MMK
                        </span>
                    </div>

                    <div>
                        <p className="text-[10px] text-muted">
                            {isOverBudget ? "Over by" : "Remaining"}
                        </p>

                        <p className={`mt-1 text-sm font-bold ${
                            isOverBudget ? "text-red-500" : "text-brand"
                        }`}>
                            {formatCurrency(Math.abs(remaining))}
                        </p>

                        <span className="text-[10px] text-muted">
                            MMK
                        </span>
                    </div>
                </div>

                {/* Budget status message */}
                <div className={`mb-5 flex items-start gap-3 rounded-xl p-4 ${
                    isOverBudget
                        ? "bg-red-50"
                        : isApproaching
                            ? "bg-amber-50"
                            : "bg-brand-light"
                }`}>

                    {isOverBudget ? (
                        <AlertTriangle size={20} className="shrink-0 text-red-500" />
                    ) : (
                        <CheckCircle2
                            size={20}
                            className={`shrink-0 ${
                                isApproaching ? "text-amber-600" : "text-brand"
                            }`}
                        />
                    )}

                    <div>
                        <p className={`text-xs font-semibold ${
                            isOverBudget
                                ? "text-red-600"
                                : isApproaching
                                    ? "text-amber-700"
                                    : "text-brand"
                        }`}>
                            {isOverBudget
                                ? "You exceeded your budget!"
                                : isApproaching
                                    ? "You're getting close to your limit!"
                                    : budget.spent === 0
                                        ? "Your budget is ready!"
                                        : "You're doing well!"
                            }
                        </p>

                        <p className="mt-1 text-[11px] leading-relaxed text-muted">
                            {isOverBudget
                                ? `Your spending is ${percentage - 100}% above the planned limit.`
                                : isApproaching
                                    ? `You have ${formatCurrency(remaining)} MMK remaining. Keep an eye on your spending.`
                                    : budget.spent === 0
                                        ? "You haven't recorded any spending in this category yet."
                                        : `You still have ${formatCurrency(remaining)} MMK available in this budget.`
                            }
                        </p>
                    </div>
                </div>

                {/* Spending insights */}
                <div className="mb-5">
                    <div className="mb-2 flex items-center gap-2">
                        <Lightbulb size={17} className="text-brand" />

                        <h3 className="text-sm font-semibold text-ink">
                            Spending Insights
                        </h3>
                    </div>

                    <p className="pl-6 text-xs leading-relaxed text-muted">
                        {isOverBudget
                            ? "Consider reducing non-essential purchases for the rest of the month."
                            : isApproaching
                                ? "Try to prioritize essential purchases until your next budget cycle."
                                : "Keep tracking your expenses to maintain a healthy spending habit."
                        }
                    </p>
                </div>

                {/* Budget note */}
                {budget.note && (
                    <div className="mb-5 rounded-lg border border-border p-3">
                        <p className="text-[10px] font-semibold text-ink">
                            Your note
                        </p>

                        <p className="mt-1 text-xs leading-relaxed text-muted">
                            {budget.note}
                        </p>
                    </div>
                )}

                {/* Recent transactions */}
                <div className="border-t border-border pt-4">
                    <div className="mb-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                            <ReceiptText size={16} className="text-muted shrink-0" />

                            <h3 className="text-sm font-semibold text-ink leading-none">
                                Recent Transactions
                            </h3>
                        </div>

                        <Link to={'/transactions'}>
                            <button 
                                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium leading-none text-brand"
                            >
                                <span>View all</span> 
                                <span aria-hidden="true">→</span>
                            </button>
                        </Link>
                    </div>

                    {recentTransactions.length > 0 ? (
                        <div className="space-y-3">

                            {recentTransactions.map(transaction => (
                                <div
                                    key={transaction.id}
                                    className="flex items-center justify-between gap-3"
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-muted">
                                            {(() => {
                                                const TransactionIcon = transaction.icon;
                                                return <TransactionIcon size={16} />;
                                            })()}
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-semibold text-ink">
                                                {transaction.title}
                                            </p>

                                            <p className="mt-1 text-[10px] text-muted">
                                                {formatDate(transaction.date)}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="shrink-0 text-xs font-semibold text-ink">
                                        {formatCurrency(transaction.amount)} MMK
                                    </p>
                                </div>
                            ))}

                        </div>
                    ) : (
                        <p className="rounded-lg bg-background px-3 py-4 text-center text-xs text-muted">
                            No transactions recorded for this category yet.
                        </p>
                    )}
                </div>

                {/* Modal actions */}
                <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-border px-4 py-2.5 text-xs font-medium text-muted transition-colors hover:bg-background"
                    >
                        Close
                    </button>

                    <button
                        type="button"
                        onClick={onEdit}
                        className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-brand-dark"
                    >
                        <Pencil size={13} />
                        Edit Budget
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ReviewBudget;
