import type { LucideIcon } from "lucide-react";
import {
    Utensils,
    CarFront,
    ShoppingBag,
    GraduationCap,
    ReceiptText,
    MoreHorizontal,
} from "lucide-react";

import type { ApiBudget } from "./budgetApi";

export interface BudgetView {
    id: string;
    name: string;
    spent: number;
    limit: number;
    percentage: number;
    color: "green" | "amber" | "red";
    date?: string;
    note?: string;
    icon: LucideIcon;
}

const ICON_MAP: Record<string, LucideIcon> = {
    food: Utensils,
    transport: CarFront,
    transportation: CarFront,
    shopping: ShoppingBag,
    education: GraduationCap,
    bills: ReceiptText,
    other: MoreHorizontal,
};

const iconFor = (title: string): LucideIcon =>
    ICON_MAP[title.trim().toLowerCase()] ?? MoreHorizontal;

const colorFor = (percentage: number, isOver: boolean): BudgetView["color"] => {
    if (isOver || percentage > 100) return "red";
    if (percentage > 80) return "red";
    if (percentage > 65) return "amber";
    return "green";
};

// API date -> "YYYY-MM-DD" (matches what <input type="date"> wants)
const toDateInput = (iso: string): string =>
    new Date(iso).toISOString().slice(0, 10);

export const toBudgetView = (b: ApiBudget): BudgetView => {
    const percentage =
        b.limit > 0 ? Math.round((b.spent / b.limit) * 100 * 10) / 10 : 0;
    const isOver = b.spent > b.limit;

    return {
        id: b._id,
        name: b.title,
        spent: b.spent,
        limit: b.limit,
        percentage,
        color: colorFor(percentage, isOver),
        date: toDateInput(b.date),
        note: b.note ?? "",
        icon: iconFor(b.title),
    };
};

export const toBudgetViews = (list: ApiBudget[]): BudgetView[] =>
    list.map(toBudgetView);