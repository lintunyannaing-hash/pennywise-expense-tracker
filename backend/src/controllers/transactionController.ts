
import mongoose from "mongoose";
import type { Request, Response } from "express";
import TransactionModel, { type TransactionProps} from "../models/Transaction.ts";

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

// GET all transactions
export const getAllTransactions = async (_req: Request, res: Response) => {
    try {
        const transactions = await TransactionModel.find()
        .sort({ createdAt: -1 })
        .lean();

        return res.status(200).json(transactions);

    } catch (error) {
        console.error("Error in getAllTransactions:", error);

        return res.status(500).json({
        message: "Internal server error",
        });
    }
};


// GET transaction by ID
export const getTransactionById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid transaction ID",
            });
        }

        const transaction = await TransactionModel.findById(id).lean();

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found",
            });
        }

        return res.status(200).json(transaction);

    } catch (error) {
        console.error("Error in getTransactionById:", error);

        return res.status(500).json({
        message: "Internal server error",
        });
    }
};


// CREATE transaction
export const createTransaction = async (req: Request, res: Response) => {
    try {
        const {
            title,
            amount,
            type,
            category,
            date,
            method,
            note,
        } = req.body as Partial<TransactionProps>;

        const transaction = await TransactionModel.create({
            title,
            amount,
            type,
            category,
            date,
            method,
            note,
        });

        return res.status(201).json(transaction);

    } catch (error) {
        console.error("Error in createTransaction:", error);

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


// UPDATE transaction
export const updateTransaction = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid transaction ID",
            });
        }

        const allowedFields = [
        "title",
        "amount",
        "type",
        "category",
        "date",
        "method",
        "note",
        ] as const;
        type AllowedField = (typeof allowedFields)[number];

        const body = req.body as Partial<Record<AllowedField, unknown>>
        const updates: Partial<Pick<TransactionProps, AllowedField>> = {};

        for (const field of allowedFields) {
            if (body[field] !== undefined) {
                (updates as Record<AllowedField, unknown>)[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update",
            });
        }

        const updatedTransaction = await TransactionModel.findByIdAndUpdate(
            id,
            updates,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedTransaction) {
            return res.status(404).json({
                message: "Transaction not found",
            });
        }

        return res.status(200).json(updatedTransaction);

    } catch (error) {
        console.error("Error in updateTransaction:", error);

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


// DELETE transaction
export const deleteTransaction = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            message: "Invalid transaction ID",
        });
        }

        const deletedTransaction = await TransactionModel.findByIdAndDelete(id);

        if (!deletedTransaction) {
        return res.status(404).json({
            message: "Transaction not found",
        });
        }

        return res.status(200).json({
        message: "Transaction deleted successfully",
        transaction: deletedTransaction,
        });

    } catch (error) {
        console.error("Error in deleteTransaction:", error);

        return res.status(500).json({
        message: "Internal server error",
        });
    }
};
