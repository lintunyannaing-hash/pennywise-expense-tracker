import mongoose from "mongoose";
import type { Request, Response } from "express";
import BudgetModel, { type BudgetProps} from "../models/Budget.ts";

const isMongooseError = (
    error: unknown
): error is { name: string; message: string } => {
    return (
        typeof error === "object" &&
        error !== null &&
        "name" in error &&
        typeof (error as { name: unknown }).name === "string"
    );
};

// GET all budgets
export const getAllBudgets = async (_req: Request, res: Response) => {
    try{
        const budgets = await BudgetModel.find()
        .sort({ createdAt: -1 })
        .lean();

        return res.status(200).json(budgets);

    } catch (error) {
        console.error("Error in getAllBudgets:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

// GET budget by ID
export const getBudgetById = async (req: Request, res: Response) => {
    try{
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid budget ID",
            });
        }

        const budget = await BudgetModel.findById(id).lean();

        if(!budget) {
            return res.status(404).json({
                message: "Budget not found",
            });
        }

        return res.status(200).json(budget);

    } catch(error) {
        console.error("Error in getBudgetById:", error);

        return res.status(500).json({
        message: "Internal server error",
        });
    }
};

export const createBudget = async (req: Request, res: Response) => {
    try{
        const {
            title,
            spent,
            limit,
            date,
            note,
        } = req.body as Partial<BudgetProps>;

        const budget = await BudgetModel.create({
            title,
            spent,
            limit,
            date,
            note,
        });

        return res.status(201).json(budget);

    } catch (error) {
        console.error("Error in createBudget:", error);

        if(
            isMongooseError(error) &&
            (
                error.name === "ValidationError" ||
                error.name === "CastError"
            )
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

// UPDATE budget
export const updateBudget = async (req: Request, res: Response) => {
    try{
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid budget ID",
            });
        }

        const allowFields = [
            "title",
            "spent",
            "limit",
            "date",
            "note",
        ] as const;
        type AllowedField = (typeof allowFields)[number];

        const body = req.body as Partial<Record<AllowedField, unknown>>;
        const updates: Partial<Pick<BudgetProps, AllowedField>>= {};

        for(const field of allowFields){
            if(body[field] !== undefined) {
                (updates as Record<AllowedField, unknown>)[field] = req.body[field];
            }
        }

        if(Object.keys(updates).length === 0){
            return res.status(400).json({
                message: "No valid fields provide for update",
            });
        }

        const updatedBudget = await BudgetModel.findByIdAndUpdate(
            id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if(!updatedBudget){
            return res.status(404).json({
                message: "Budget not found",
            });
        }

        return res.status(200).json(updatedBudget);

    } catch (error) {
        console.error("Error in updateBudget:", error);

        if (
            isMongooseError(error) &&
            (
                error.name === "ValidationError" ||
                error.name === "CastError"
            )
        ) {
        return res.status(400).json({
            message: "Invalid transaction data",
            error: error.message,
        });
        }

        return res.status(500).json({
        message: "Internal server error",
        });
    }
};

// DELETE budget
export const deleteBudget = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid budget ID",
            });
        }

        const deletedBudget = await BudgetModel.findByIdAndDelete(id);

        if(!deletedBudget){
            return res.status(404).json({
                message: "Budget not found",
            });
        }

        return res.status(200).json({
            message: "Budget deleted sucessfully",
            budget: deletedBudget
        });

    } catch (error) {
        console.error("Error in delete budget", error);

        return res.status(500).json({
            message: "Internal server error"
        })
    }
};