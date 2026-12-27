import type { LucideIcon } from "lucide-react";
import {
    Utensils, ShoppingBag, Car, Receipt, GraduationCap,
    Wallet, MoreHorizontal,
} from "lucide-react";

import type { ApiTransaction } from "./transactionApi";
import { toUiMethod } from "./transactionApi";

// Local view type (same shape as TransactionProp in Transactions.tsx)
export interface TransactionView {
    id: string;
    title: string;
    category: string;
    date: string;        // "YYYY-MM-DD" — keeps existing date renderer working
    method: string;      // UI label
    amount: number;      // positive
    type: "income" | "expense";
    icon: LucideIcon;
    color: string;
    note: string;
}

// Same style map as Transactions.tsx (kept in sync)
const STYLE_MAP: Record<string, { icon: LucideIcon; color: string }> = {
    Food: { icon: Utensils, color: "bg-orange-50 text-orange-600" },
    Transport: { icon: Car, color: "bg-purple-50 text-purple-600" },
    Transportation: { icon: Car, color: "bg-purple-50 text-purple-600" },
    Shopping: { icon: ShoppingBag, color: "bg-pink-50 text-pink-600" },
    Education: { icon: GraduationCap, color: "bg-indigo-50 text-indigo-600" },
    Bills: { icon: Receipt, color: "bg-blue-50 text-blue-600" },
    Salary: { icon: Wallet, color: "bg-brand-light text-brand" },
    Freelance: { icon: Wallet, color: "bg-brand-light text-brand" },
    Business: { icon: Wallet, color: "bg-brand-light text-brand" },
    Investment: { icon: Wallet, color: "bg-brand-light text-brand" },
    Other: { icon: MoreHorizontal, color: "bg-gray-100 text-gray-600" },
};

const styleFor = (category: string, type: string) =>
    STYLE_MAP[category] ?? {
        icon: MoreHorizontal,
        color:
            type === "income"
                ? "bg-brand-light text-brand"
                : "bg-gray-100 text-gray-600",
    };

const toDateInputValue = (iso: string): string =>
    new Date(iso).toISOString().slice(0, 10); // "YYYY-MM-DD"

export const toTransactionView = (t: ApiTransaction): TransactionView => {
    const style = styleFor(t.category, t.type);
    return {
        id: t._id,
        title: t.title,
        category: t.category,
        date: toDateInputValue(t.date),
        method: toUiMethod(t.method),
        amount: Math.abs(t.amount),
        type: t.type,
        icon: style.icon,
        color: style.color,
        note: t.note ?? "",
    };
};

export const toTransactionViews = (
    list: ApiTransaction[]
): TransactionView[] => list.map(toTransactionView);