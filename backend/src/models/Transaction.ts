
import mongoose, { Schema, type Model } from "mongoose";

export interface TransactionProps {
    title: string;
    amount: number;
    type: string;
    category: string;
    date: Date;
    method: string;
    note?: string;
    createdAt?: Date;
    updatedAt?: Date;
};

const transactionSchema = new Schema<TransactionProps>(
    {
        title: {
        type: String,
        required: [true, "Transaction title is required"],
        trim: true,
        },

        amount: {
        type: Number,
        required: [true, "Transaction amount is required"],
        min: [0.01, "Amount must be greater than zero"],
        },

        type: {
        type: String,
        required: [true, "Transaction type is required"],
        enum: ["income", "expense"],
        },

        category: {
        type: String,
        required: [true, "Category is required"],
        trim: true,
        },

        date: {
        type: Date,
        required: [true, "Transaction date is required"],
        },

        method: {
        type: String,
        required: [true, "Payment method is required"],
        enum: ["cash", "card", "bank transfer", "mobile wallet"],
        lowercase: true,
        trim: true,
        },

        note: {
        type: String,
        default: "",
        trim: true,
        },
    },
    {
        timestamps: true,
    }
);

// Index for newest-first transaction queries
transactionSchema.index({ createdAt: -1 });

const TransactionModel: Model<TransactionProps> = 
    (mongoose.models.Transaction as Model<TransactionProps> | undefined) ||
    mongoose.model<TransactionProps>("Transaction", transactionSchema, "transactions");

export default TransactionModel;
