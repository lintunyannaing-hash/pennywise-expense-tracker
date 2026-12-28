import mongoose, { Schema, type Model } from "mongoose";

export interface BudgetProps {
    title: string;
    spent: number;
    limit: number;
    date: Date;
    note?: string;
    createdAt?: Date;
    updatedAt?: Date;
};

const budgetSchema = new Schema<BudgetProps>(
    {
        title: {
            type: String,
            required: [true, "Budget title is required"],
            trim: true,
        },

        spent: {
            type: Number,
            default: 0,
            min: [0, "Spent amount can't be negative"],
        },

        limit: {
            type: Number,
            required: [true, "Budget limit is required"],
            min: [0.01, "Limit must be greater than zero"],
        },

        date: {
            type: Date,
            required: [true, "Budget date is required"],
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

budgetSchema.index(
    { title: 1, date: 1 },
    { unique: true }
);

const BudgetModel: Model<BudgetProps> =
    (mongoose.models.Budget as Model<BudgetProps> | undefined) ||
    mongoose.model<BudgetProps>("Budget", budgetSchema, "budgets");

export default BudgetModel;