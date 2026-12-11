import {
    Utensils,
    CarFront,
    ShoppingBag,
    GraduationCap,
    ReceiptText,
    MoreHorizontal,
    Pencil,
    Plus,
    X,
    AlertTriangle,
    Info,
} from 'lucide-react';
import { useState } from 'react';



const budgetCategories = [
    {
        name: 'Food',
        spent: 320000,
        limit: 400000,
        icon: Utensils,
        color: 'green',
    },
    {
        name: 'Transport',
        spent: 125000,
        limit: 200000,
        icon: CarFront,
        color: 'green',
    },
    {
        name: 'Shopping',
        spent: 280000,
        limit: 250000,
        icon: ShoppingBag,
        color: 'red',
    },
    {
        name: 'Education',
        spent: 100000,
        limit: 200000,
        icon: GraduationCap,
        color: 'green',
    },
    {
        name: 'Bills',
        spent: 300000,
        limit: 350000,
        icon: ReceiptText,
        color: 'amber',
    },
    {
        name: 'Other',
        spent: 0,
        limit: 100000,
        icon: MoreHorizontal,
        color: 'green',
    },    
];

const bigExpense = budgetCategories.filter(item => item.spent > item.limit);

const Budgets = () => {
    const [showBudget, setShowBudget] = useState(false);

    const formatAmount = (amount: number) => {
        return amount.toLocaleString('en-US');
    };

    const totalBudget = budgetCategories.reduce(
        (total, category) => total + category.limit,
        0
    );

    const totalSpent = budgetCategories.reduce(
        (total, category) => total + category.spent,
        0
    );

    const remaining = totalBudget - totalSpent;

    const overallPercentage = totalBudget > 0
        ? Math.round((totalSpent / totalBudget) * 100)
        : 0
    ;



    return(
        <div className="mx-auto max-w-[1400px] p-5 sm:p-8">

            {/* Page heading */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-ink">
                        Give every kyat a purpose.
                    </h1>
                    <p className="mt-2 text-sm text-muted">
                        Set a little aside for the things that matter this December.
                    </p>
                </div>

                <button 
                    onClick={() => setShowBudget(true)}
                    className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
                >
                    <Plus size={17} />
                    Add Budget
                </button>
            </div>

            {/* Monthly budget overview */}
            <section className="mb-5 rounded-xl border border-border bg-white p-5 shadow-sm">

                {/* Overview heading */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-ink">
                        December budget
                    </h2>
                    <p className="text-[10px] text-muted">
                        Monthly limit . {formatAmount(totalBudget)} MMK
                    </p>
                </div>

                {/* Budget summary */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

                    {/* Total budget */}
                    <div>
                        <p className="text-xs text-muted">
                            Total budget
                        </p>

                        <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink">
                            {formatAmount(totalBudget)}
                            <span className="ml-1 text-[10px] font-normal text-muted">
                                MMK
                            </span>
                        </h3>
                    </div>

                    {/* Total spent */}
                    <div>
                        <p className="text-xs text-muted">
                            Total Spent
                        </p>

                        <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink">
                            {formatAmount(totalSpent)}
                            <span className="ml-1 text-[10px] font-normal text-muted">
                                MMK
                            </span>
                        </h3>
                    </div>

                    {/* Remaining budget */}
                    <div>
                        <p className="text-xs text-muted">
                            Remaining
                        </p>

                        <h3 className={`mt-1 text-2xl font-bold tracking-tight ${
                            remaining >= 0 ? 'text-brand' : 'text-red-600'
                            }
                        `}>
                            {formatAmount(Math.abs(remaining))}
                            <span className="ml-1 text-[10px] font-normal text-muted">
                                MMK
                            </span>
                        </h3>
                    </div>
                </div>

                {/* Overall progress bar */}
                <div className="mt-5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-background">
                        <div
                            className={`h-full rounded-full ${
                                remaining < 0 ? 'bg-red-500' : 'bg-brand'
                                }
                            `}
                            style={{
                                width: `${Math.min(overallPercentage, 100)}%`
                            }}
                        >
                        </div>
                    </div>
                </div>

                {/* Progress information */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                    <span className="text-muted">
                        {overallPercentage}% of your monthly budget used
                    </span>

                    <span className={`font-medium ${
                        remaining >= 0 ? 'text-brand' : 'text-red-600'
                        }
                    `}>
                        {remaining >= 0
                            ? `${100 - overallPercentage}% left to spend`
                            : 'Monthly budget exceeded'
                        }
                    </span>
                </div>
            </section>

            {/* Budget Wraning */}
            {bigExpense.map((item => {
                
                const exceed = Number(item.spent - item.limit);

                return(
                    <div className={`mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg px-4 py-4 ${
                        exceed > 0
                            ? 'bg-red-50'
                            : 'bg-brand-light'
                        }
                    `}
                    key={item.name}
                    >
                        {
                            exceed > 0
                                ? (
                                    <div className="flex items-center gap-2">
                                        <AlertTriangle
                                            size={15}
                                            className="shrink-0 text-red-500"
                                        />

                                        <p className="text-xs text-red-600">
                                            Shopping is {formatAmount(exceed)} over budget. A small adjustment can help next month.
                                        </p>
                                    </div>
                                )
                                : (
                                    <p className="text-xs text-brand">
                                        Everything will be under schedule.
                                    </p>
                                )
                        }
                        <button className={`text-xs font-semibold hover:underline ${
                            exceed > 0 
                                ? 'text-red-600'
                                : 'text-brand'
                            }
                        `}>
                            Review budget →
                        </button>
                    </div>
                )
            }))}

            {/* Categroy budget cards */}
            <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

                {budgetCategories.map((category) => {
                    const Icon = category.icon;

                    const percentage = category.limit > 0
                        ? Math.round((category.spent / category.limit) * 100)
                        : 0
                    ;

                    const remainingAmount = category.limit - category.spent;

                    const isOverBudget = remainingAmount < 0;
                    const isApproaching = percentage >= 85 && percentage <= 100;

                    const progressColor = isOverBudget
                        ? 'bg-red-500'
                        : isApproaching
                            ? 'bg-amber-600'
                            : 'bg-brand'
                    ;

                    const statusColor = isOverBudget
                        ? 'bg-red-50 text-red-600'
                        : isApproaching
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-brand-light text-brand'
                    ;

                    const statusText = isOverBudget
                        ? 'Over budget'
                        : isApproaching
                            ? 'Approaching limit'
                            : category.spent === 0
                                ? 'Ready when you are'
                                : 'On track'
                    ;

                    return(
                        <article
                            key={category.name}
                            className="rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                        >

                            {/* Card heading */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${statusColor}`}>
                                        <Icon size={18} />
                                    </div>

                                    <h3 className="text-sm font-semibold text-ink">
                                        {category.name}
                                    </h3>
                                </div>

                                <button className="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-brand">
                                    <Pencil size={12} />
                                    Edit
                                </button>
                            </div>

                            {/* Spending amount */}
                            <div className="mt-4 flex flex-wrap items-baseline gap-2">
                                <h2 className="text-xl font-bold tracking-tight text-ink">
                                    {formatAmount(category.spent)}
                                </h2>

                                <span className="text-[10px] text-muted">
                                    / {formatAmount(category.limit)} MMK
                                </span>
                            </div>

                            {/* Category progress */}
                            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-background">
                                <div
                                    className={`h-full rounded-full transition-all ${progressColor}`}
                                    style={{
                                        width: `${Math.min(percentage, 100)}%`
                                    }}
                                >

                                </div>
                            </div>

                            {/* Percentage and remaining */}
                            <div className="mt-2 flex items-center justify-between gap-2 text-[10px]">
                                <span className="text-muted">
                                    {percentage}% used
                                </span>

                                <span className={`text-right ${
                                    isOverBudget ? 'text-red-600' : 'text-brand'
                                }`}>
                                    {isOverBudget
                                        ? `${formatAmount(Math.abs(remainingAmount))} MMK over budget`
                                        : `${formatAmount(remainingAmount)} MMK left`
                                    }
                                </span>
                            </div>

                            {/* Status label */}
                            <div className="mt-3">
                                <span className={`inline-flex rounded-md px-2 py-1 text-[10px] font-medium ${statusColor}`}>
                                    {statusText}
                                </span>
                            </div>
                        </article>
                    )
                })}

            </section>

            {/* Footer */}
            <footer className="mt-5 flex items-center gap-2 text-[10px] text-muted">
                <Info size={13} />

                <p>
                    Budgets reset each month. Your transaction history stays right where it is.
                </p>
            </footer>

            {/* Add Budget modal */}
            {showBudget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-start justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-ink">
                                    Add Budget
                                </h2>
                                <p className="mt-1 text-xs text-muted">
                                    Record a new budget.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowBudget(false)}
                                aria-label="close"
                                className="rounded-lg p-1.5 text-muted hover:bg-background"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <form
                            onSubmit={(event) => {
                                event.preventDefault()
                                setShowBudget(false)
                            }}
                            className="space-y-4"
                        >
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-ink">
                                    Budget title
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
                                    type="number"
                                    min="1"
                                    placeholder="85000"
                                    className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brand"
                                    required
                                />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowBudget(false)}
                                    className="rounded-lg border border-border px-4 py-2.5 text-xs font-medium text-muted hover:bg-background"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-lg bg-brand px-4 py-2.5 text-xs font-medium text-white hover:bg-brand-dark"
                                >
                                    Save Budget
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Budgets;