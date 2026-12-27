import mongoose from "mongoose";
import type { Request, Response } from "express";
import BudgetModel, { type BudgetProps } from "../models/Budget.ts";
import TransactionModel from "../models/Transaction.ts";

const isMongooseError = (
    error: unknown
): error is { name: string; message: string; code?: number } => {
    return (
        typeof error === "object" &&
        error !== null &&
        "name" in error &&
        typeof (error as { name: unknown }).name === "string"
    );
};

// ---------- helper: compute spent for one budget from Transactions ----------
const computeSpentForBudget = async (budget: {
    title: string;
    date: Date;
}): Promise<number> => {
    const ref = new Date(budget.date);
    const start = new Date(
        Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), 1)
    );
    const end = new Date(
        Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth() + 1, 1)
    );

    const rows = await TransactionModel.aggregate<{ total: number }>([
        {
            $match: {
                type: "expense",
                date: { $gte: start, $lt: end },
                $expr: {
                    $eq: [
                        { $toLower: { $trim: { input: "$category" } } },
                        { $toLower: { $trim: { input: budget.title } } },
                    ],
                },
            },
        },
        { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    return rows[0]?.total ?? 0;
};

// ---------- GET all budgets (spent computed from Transactions) ----------
export const getAllBudgets = async (_req: Request, res: Response) => {
    try {
        const budgets = await BudgetModel.find()
            .sort({ createdAt: -1 })
            .lean();

        const enriched = await Promise.all(
            budgets.map(async (budget) => {
                const spent = await computeSpentForBudget(budget);
                return { ...budget, spent };
            })
        );

        return res.status(200).json(enriched);
    } catch (error) {
        console.error("Error in getAllBudgets:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

// ---------- GET budget by ID (spent computed from Transactions) ----------
export const getBudgetById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid budget ID",
            });
        }

        const budget = await BudgetModel.findById(id).lean();

        if (!budget) {
            return res.status(404).json({
                message: "Budget not found",
            });
        }

        const spent = await computeSpentForBudget(budget);

        return res.status(200).json({ ...budget, spent });
    } catch (error) {
        console.error("Error in getBudgetById:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

// ---------- CREATE budget (spent starts at 0; computed on read) ----------
export const createBudget = async (req: Request, res: Response) => {
    try {
        const { title, limit, date, note } = req.body as Partial<BudgetProps>;

        const budget = await BudgetModel.create({
            title,
            spent: 0,
            limit,
            date,
            note,
        });

        return res.status(201).json(budget);
    } catch (error) {
        console.error("Error in createBudget:", error);

        if (isMongooseError(error) && error.code === 11000) {
            return res.status(409).json({
                message: "A budget for this category and month already exists",
            });
        }

        if (
            isMongooseError(error) &&
            (error.name === "ValidationError" || error.name === "CastError")
        ) {
            return res.status(400).json({
                message: "Invalid budget data",
                error: error.message,
            });
        }

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

// ---------- UPDATE budget (spent not user-editable) ----------
export const updateBudget = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid budget ID",
            });
        }

        const allowFields = ["title", "limit", "date", "note"] as const;
        type AllowedField = (typeof allowFields)[number];

        const body = req.body as Partial<Record<AllowedField, unknown>>;
        const updates: Partial<Pick<BudgetProps, AllowedField>> = {};

        for (const field of allowFields) {
            if (body[field] !== undefined) {
                (updates as Record<AllowedField, unknown>)[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update",
            });
        }

        const updatedBudget = await BudgetModel.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true,
        });

        if (!updatedBudget) {
            return res.status(404).json({
                message: "Budget not found",
            });
        }

        return res.status(200).json(updatedBudget);
    } catch (error) {
        console.error("Error in updateBudget:", error);

        if (isMongooseError(error) && error.code === 11000) {
            return res.status(409).json({
                message: "A budget for this category and month already exists",
            });
        }

        if (
            isMongooseError(error) &&
            (error.name === "ValidationError" || error.name === "CastError")
        ) {
            return res.status(400).json({
                message: "Invalid budget data",
                error: error.message,
            });
        }

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

// ---------- DELETE budget ----------
export const deleteBudget = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid budget ID",
            });
        }

        const deletedBudget = await BudgetModel.findByIdAndDelete(id);

        if (!deletedBudget) {
            return res.status(404).json({
                message: "Budget not found",
            });
        }

        return res.status(200).json({
            message: "Budget deleted successfully",
            budget: deletedBudget,
        });
    } catch (error) {
        console.error("Error in deleteBudget:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};