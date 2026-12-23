import {
    Utensils,
    CarFront,
    ShoppingBag,
    GraduationCap,
    ReceiptText,
    MoreHorizontal,
    Pencil,
    Plus,
    AlertTriangle,
    Info,
    type LucideIcon,
} from 'lucide-react';

import { useState } from 'react';
import BudgetModal, { type BudgetFormData } from '../Modal/BudgetModal';

import type {
    Budget
} from "../type";

import { formatCurrency } from '../utils/formatCurrency';
import ReviewBudget from '../Modal/ReviewBudget';



interface BudgetProp extends Budget {
    icon: LucideIcon;
};

const initialBudgetCategories: BudgetProp[] = [
    {
        id: '1',
        name: 'Food',
        spent: 320000,
        limit: 400000,
        percentage: 80,
        color: 'green',
        icon: Utensils,
    },
    {
        id: '2',
        name: 'Transport',
        spent: 125000,
        limit: 200000,
        percentage: 62.5,
        color: 'green',
        icon: CarFront,
    },
    {
        id: '3',
        name: 'Shopping',
        spent: 280000,
        limit: 250000,
        percentage: 112,
        color: 'red',
        icon: ShoppingBag,
    },
    {
        id: '4',
        name: 'Education',
        spent: 100000,
        limit: 200000,
        percentage: 50,
        color: 'green',
        icon: GraduationCap,
    },
    {
        id: '5',
        name: 'Bills',
        spent: 300000,
        limit: 350000,
        percentage: 85.7,
        color: 'amber',
        icon: ReceiptText,
    },
    {
        id: '6',
        name: 'Other',
        spent: 0,
        limit: 100000,
        percentage: 0,
        color: 'green',
        icon: MoreHorizontal,
    },    
];

const Budgets = () => {

    // Budget Form type
    const [showAddBudget, setShowAddBudget] = useState(false);
    // Budget Review Option
    const [reviewBudget, setReviewBudget] = useState(false);
    // Edit Budget Modal
    const [editBudget, setEditBudget] = useState(false);

    // Input data to budget Array
    const [budgetCategories, setBudgetCategories] = 
        useState<BudgetProp[]>(initialBudgetCategories)
    ;

    // Select budget for Editing
    const [selectedBudget, setSelectedBudget] = 
        useState<BudgetProp | null>(null);
    
    // For Alert Section => Data
    const bigExpense = budgetCategories.filter(item => item.spent > item.limit);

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

    // Add Budget section
    const handleAddBudget = (budget: BudgetFormData) => {
        const isOverBudget = budget.spent > budget.limit;
        const per = Math.round((budget.spent / budget.limit) * 100);

        const newBudget: BudgetProp = {
            id: crypto.randomUUID(),
            name: budget.title,
            spent: budget.spent,
            limit: budget.limit,
            date: budget.date,
            note: budget.note,
            percentage: budget.limit > 0
                ? per
                : 0,
            
            color: isOverBudget 
                ? 'red'
                : per > 80
                    ? "red"
                    : per >65 
                        ? "amber"
                        : "green"
            ,
            
            icon: MoreHorizontal,
        };

        setBudgetCategories((prev) => [...prev, newBudget]);

        setShowAddBudget(false);
    };

    // Update Budget
    const handleUpdateBudget = (budget: BudgetFormData) => {
        if(!selectedBudget) return;

        const updatedBudget: BudgetProp = {
            ...selectedBudget,
            name: budget.title,
            spent: budget.spent,
            limit: budget.limit,
            date: budget.date,
            note: budget.note,
            percentage: budget.limit > 0
                ? Math.round((budget.spent / budget.limit) * 100)
                : 0,
        };

        setBudgetCategories(prev  => 
            prev.map(item => 
                item.id === selectedBudget.id
                    ? updatedBudget
                    : item
            )
        );

        setSelectedBudget(null);
        setEditBudget(false);
    };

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
                    onClick={() => {
                        setShowAddBudget(true)
                    }}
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
                        Monthly limit . {formatCurrency(totalBudget)} MMK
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
                            {formatCurrency(totalBudget)}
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
                            {formatCurrency(totalSpent)}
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
                            {formatCurrency(Math.abs(remaining))}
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
                                            {item.name} is {formatCurrency(exceed)} over budget. A small adjustment can help next month.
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
                        `}
                            onClick={() => {
                                setSelectedBudget(item);
                                setReviewBudget(true);
                            }}
                        >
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

                                <button 
                                    onClick={() => {
                                        setSelectedBudget(category)
                                        setEditBudget(true)
                                    }}
                                    className="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-brand"
                                >
                                    <Pencil size={12} />
                                    Edit
                                </button>
                            </div>

                            {/* Spending amount */}
                            <div className="mt-4 flex flex-wrap items-baseline gap-2">
                                <h2 className="text-xl font-bold tracking-tight text-ink">
                                    {formatCurrency(category.spent)}
                                </h2>

                                <span className="text-[10px] text-muted">
                                    / {formatCurrency(category.limit)} MMK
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
                                        ? `${formatCurrency(Math.abs(remainingAmount))} MMK over budget`
                                        : `${formatCurrency(remainingAmount)} MMK left`
                                    }
                                </span>
                            </div>

                            {/* Status label */}
                            <div className="mt-3 flex flex-row items-center justify-between gap-3">
                                <span className={`inline-flex rounded-md px-2 py-1 text-[10px] font-medium ${statusColor}`}>
                                    {statusText}
                                </span>

                                <button
                                    type='button'
                                    onClick={() => {
                                        setSelectedBudget(category)
                                        setReviewBudget(true)
                                    }}
                                    className='text-xs font-medium p-2 rounded-lg text-muted bg-brand-light transition-colors hover:text-brand hover:bg-brand-dark'
                                >
                                    Review
                                </button>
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
            {showAddBudget && (
                <BudgetModal
                    showAddBudget={showAddBudget}
                    setShowAddBudget={setShowAddBudget}
                    onSave={handleAddBudget}
                />
            )}

            {/* Edit Budget Modal */}
            {editBudget && selectedBudget && (
                <BudgetModal
                    showAddBudget = {editBudget}
                    setShowAddBudget={setEditBudget}
                    initialBudget={{
                        title: selectedBudget.name,
                        spent: selectedBudget.spent,
                        limit: selectedBudget.limit,
                        date: selectedBudget.date ?? '',
                        note: selectedBudget.note ?? '',
                    }}
                    onSave={handleUpdateBudget}
                />
            )}

            {/* Review Budget modal */}
            {reviewBudget && selectedBudget && (
                <ReviewBudget
                    budget={selectedBudget}
                    onClose={() => setReviewBudget(false)}
                    onEdit={() => {
                        setReviewBudget(false);
                        setEditBudget(true);
                    }}
                />
            )}

        </div>
    )
}

export default Budgets;