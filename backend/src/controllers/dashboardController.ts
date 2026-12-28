import type { Request, Response } from "express";
import TransactionModel from "../models/Transaction.ts";
import BudgetModel from "../models/Budget.ts";

// ---------- constants ----------

const MONTH_NAMES = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

const MONTHS_WINDOW = 6;
const RECENT_TRANSACTIONS_LIMIT = 4;
const TOP_BUDGETS_LIMIT = 3;

// ---------- helper functions ----------

const round2 = (value: number): number =>
    Math.round((value + Number.EPSILON) * 100) / 100;

const normalizeCategory = (value: string): string =>
    value.trim().toLowerCase();

/**
 * Returns UTC month boundaries:
 * [first day of current month, first day of next month)
 */
const getUtcMonthBounds = (reference: Date) => {
    const start = new Date(
        Date.UTC(
            reference.getUTCFullYear(),
            reference.getUTCMonth(),
            1
        )
    );

    const end = new Date(
        Date.UTC(
            reference.getUTCFullYear(),
            reference.getUTCMonth() + 1,
            1
        )
    );

    return { start, end };
};

// ---------- response interfaces ----------

interface MonthlyOverviewItem {
    month: string;
    year: number;
    monthKey: string;
    income: number;
    expense: number;
}

interface ExpenseBreakdownItem {
    category: string;
    amount: number;
}

interface MonthlyBudgetItem {
    category: string;
    spent: number;
    limit: number;
    remaining: number;
    percentageUsed: number;
}

// ---------- dashboard controller ----------

export const getDashboard = async (
    req: Request,
    res: Response
) => {
    try {
        // Parse ?month=YYYY-MM; fall back to current month if missing/invalid.
        const monthParam =
            typeof req.query.month === "string"
                ? req.query.month
                : undefined;

        let now = new Date();

        if (monthParam && /^\d{4}-\d{2}$/.test(monthParam)) {
            const [y, m] = monthParam.split("-").map(Number);

            if (m >= 1 && m <= 12 && y >= 1970 && y <= 9999) {
                // Use the first day of the selected month (UTC).
                now = new Date(Date.UTC(y, m - 1, 1));
            }
        }

        const {
            start: currentMonthStart,
            end: currentMonthEnd,
        } = getUtcMonthBounds(now);

        // First day of the oldest month in the six-month window.
        const windowStart = new Date(
            Date.UTC(
                now.getUTCFullYear(),
                now.getUTCMonth() - (MONTHS_WINDOW - 1),
                1
            )
        );

        // ============================================================
        // 1. ALL-TIME INCOME, EXPENSE AND BALANCE
        // ============================================================

        const totalsByType = await TransactionModel.aggregate<{
            _id: string;
            total: number;
        }>([
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" },
                },
            },
        ]);

        let totalIncome = 0;
        let totalExpense = 0;

        for (const row of totalsByType) {
            if (row._id === "income") {
                totalIncome = row.total;
            } else if (row._id === "expense") {
                totalExpense = row.total;
            }
        }

        const totalBalance = round2(
            totalIncome - totalExpense
        );

        // ============================================================
        // 2. CURRENT-MONTH (selected month) EXPENSES BY CATEGORY
        // ============================================================

        const currentMonthExpenseRows =
            await TransactionModel.aggregate<{
                _id: string;
                total: number;
                displayCategory: string;
            }>([
                {
                    $match: {
                        type: "expense",
                        date: {
                            $gte: currentMonthStart,
                            $lt: currentMonthEnd,
                        },
                    },
                },
                {
                    $sort: {
                        category: 1,
                        _id: 1,
                    },
                },
                {
                    $group: {
                        _id: {
                            $toLower: {
                                $trim: {
                                    input: "$category",
                                },
                            },
                        },
                        total: {
                            $sum: "$amount",
                        },
                        displayCategory: {
                            $first: "$category",
                        },
                    },
                },
                {
                    $sort: {
                        total: -1,
                        _id: 1,
                    },
                },
            ]);

        const currentMonthExpenseByNorm =
            new Map<string, number>();

        const expenseBreakdown: ExpenseBreakdownItem[] = [];

        for (const row of currentMonthExpenseRows) {
            const categoryKey = normalizeCategory(row._id);

            currentMonthExpenseByNorm.set(
                categoryKey,
                row.total
            );

            expenseBreakdown.push({
                category: row.displayCategory.trim(),
                amount: round2(row.total),
            });
        }

        // ============================================================
        // 3. MONTHLY INCOME VS EXPENSE (SIX MONTHS ENDING AT selected)
        // ============================================================

        const monthlyOverviewRows =
            await TransactionModel.aggregate<{
                _id: {
                    year: number;
                    month: number;
                };
                income: number;
                expense: number;
            }>([
                {
                    $match: {
                        date: {
                            $gte: windowStart,
                            $lt: currentMonthEnd,
                        },
                        type: {
                            $in: ["income", "expense"],
                        },
                    },
                },
                {
                    $group: {
                        _id: {
                            year: {
                                $year: "$date",
                            },
                            month: {
                                $month: "$date",
                            },
                        },
                        income: {
                            $sum: {
                                $cond: [
                                    { $eq: ["$type", "income"] },
                                    "$amount",
                                    0,
                                ],
                            },
                        },
                        expense: {
                            $sum: {
                                $cond: [
                                    { $eq: ["$type", "expense"] },
                                    "$amount",
                                    0,
                                ],
                            },
                        },
                    },
                },
            ]);

        const monthlyMap = new Map<
            string,
            {
                income: number;
                expense: number;
            }
        >();

        for (const row of monthlyOverviewRows) {
            const key = `${row._id.year}-${row._id.month}`;

            monthlyMap.set(key, {
                income: row.income,
                expense: row.expense,
            });
        }

        const monthlyOverview: MonthlyOverviewItem[] = [];

        // Generate all six months ending at `now`, including zero months.
        for (let i = MONTHS_WINDOW - 1; i >= 0; i--) {
            const date = new Date(
                Date.UTC(
                    now.getUTCFullYear(),
                    now.getUTCMonth() - i,
                    1
                )
            );

            const year = date.getUTCFullYear();
            const monthNumber = date.getUTCMonth() + 1;

            const monthKey = `${year}-${String(
                monthNumber
            ).padStart(2, "0")}`;

            const mapKey = `${year}-${monthNumber}`;

            const entry = monthlyMap.get(mapKey) ?? {
                income: 0,
                expense: 0,
            };

            monthlyOverview.push({
                month: MONTH_NAMES[date.getUTCMonth()],
                year,
                monthKey,
                income: round2(entry.income),
                expense: round2(entry.expense),
            });
        }

        // ============================================================
        // 4. FOUR MOST RECENT TRANSACTIONS (global)
        // ============================================================

        const recentTransactions = await TransactionModel.find()
            .sort({
                date: -1,
                createdAt: -1,
                _id: -1,
            })
            .limit(RECENT_TRANSACTIONS_LIMIT)
            .select(
                "title amount type category date method"
            )
            .lean();

        // ============================================================
        // 5. SELECTED-MONTH BUDGET OVERVIEW
        // ============================================================

        const currentMonthBudgets = await BudgetModel.find({
            date: {
                $gte: currentMonthStart,
                $lt: currentMonthEnd,
            },
        }).lean();

        const budgetLimitByNorm = new Map<
            string,
            {
                limit: number;
                category: string;
            }
        >();

        for (const budget of currentMonthBudgets) {
            const categoryKey = normalizeCategory(budget.title);

            const existing = budgetLimitByNorm.get(categoryKey);

            if (existing) {
                existing.limit += budget.limit;
            } else {
                budgetLimitByNorm.set(categoryKey, {
                    limit: budget.limit,
                    category: budget.title.trim(),
                });
            }
        }

        const allMonthlyBudgets: MonthlyBudgetItem[] = [];

        let totalBudgetLimit = 0;
        let totalBudgetedSpending = 0;

        for (const [categoryKey, budget] of budgetLimitByNorm) {
            const spent =
                currentMonthExpenseByNorm.get(categoryKey) ?? 0;

            const remaining = budget.limit - spent;

            const percentageUsed =
                budget.limit > 0
                    ? round2((spent / budget.limit) * 100)
                    : 0;

            allMonthlyBudgets.push({
                category: budget.category,
                spent: round2(spent),
                limit: round2(budget.limit),
                remaining: round2(remaining),
                percentageUsed,
            });

            totalBudgetLimit += budget.limit;
            totalBudgetedSpending += spent;
        }

        allMonthlyBudgets.sort(
            (a, b) =>
                b.spent - a.spent ||
                a.category.localeCompare(b.category)
        );

        const monthlyBudgets = allMonthlyBudgets.slice(
            0,
            TOP_BUDGETS_LIMIT
        );

        const remainingMonthlyBudget = round2(
            totalBudgetLimit - totalBudgetedSpending
        );

        // ============================================================
        // 6. SEND DASHBOARD RESPONSE
        // ============================================================

        return res.status(200).json({
            success: true,
            data: {
                summary: {
                    totalBalance,
                    totalIncome: round2(totalIncome),
                    totalExpense: round2(totalExpense),
                    remainingMonthlyBudget,
                },

                monthlyOverview,

                expenseBreakdown,

                recentTransactions,

                monthlyBudgets,
            },
        });
    } catch (error) {
        console.error("Error in getDashboard:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve dashboard data.",
        });
    }
};