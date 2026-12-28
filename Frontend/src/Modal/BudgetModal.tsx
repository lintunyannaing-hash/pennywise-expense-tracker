import { useState, useEffect } from "react";
import { X, Info } from "lucide-react";
import type { Dispatch, SetStateAction, FormEvent } from "react";

export interface BudgetFormData {
    title: string;
    limit: number;
    date: string;
    note: string;
}

interface BudgetModalProps {
    showAddBudget: boolean;
    setShowAddBudget: Dispatch<SetStateAction<boolean>>;
    onSave?: (budget: BudgetFormData) => void;
    initialBudget?: BudgetFormData | null;
}

const BudgetModal = ({
    showAddBudget,
    setShowAddBudget,
    onSave,
    initialBudget = null,
}: BudgetModalProps) => {
    const [title, setTitle] = useState("");
    const [limit, setLimit] = useState("");
    const [date, setDate] = useState("2026-12-11");
    const [note, setNote] = useState("");

    // Option 
    const CATEGORY_OPTIONS = ["Food", "Transport", "Shopping", "Education", "Bills", "Other"];

    useEffect(() => {
        if (initialBudget) {
            setTitle(initialBudget.title);
            setLimit(String(initialBudget.limit));
            setDate(initialBudget.date);
            setNote(initialBudget.note);
        } else {
            setTitle("");
            setLimit("");
            setDate(new Date().toISOString().slice(0, 10));
            setNote("");
        }
    }, [initialBudget, showAddBudget]);

    if (!showAddBudget) {
        return null;
    }

    const closeModal = () => {
        setShowAddBudget(false);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const budget: BudgetFormData = {
            title,
            limit: Number(limit),
            date,
            note,
        };

        onSave?.(budget);
        // closeModal() is intentionally NOT called here —
        // parent closes the modal only after the API succeeds.
    };

    return (
        <div
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
        >
            <div
                onClick={(event) => event.stopPropagation()}
                className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            >
                {/* Modal Heading */}
                <div className="mb-5 flex items-start justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-ink">
                            {initialBudget ? "Edit budget" : "Add budget"}
                        </h2>
                        <p className="mt-1 text-xs text-muted">
                            A small entry toward a clearer picture.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeModal}
                        aria-label="Close modal"
                        className="rounded-lg p-1.5 text-muted transition-colors hover:bg-background"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Budget Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Budget Category */}
                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-ink">
                            Category
                        </label>
                        <select
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full rounded-lg border border-border bg-white px-2 py-2.5 text-xs outline-none focus:border-brand"
                            required
                        >
                            <option value="">Select Category...</option>
                            {CATEGORY_OPTIONS.map((c) => (
                                <option value={c} key={c}>{c}</option>
                            ))}
                        </select>
                        <p className="mt-1 text-[10px] text-muted">
                            Must match a transaction category so spending is tracked correctly.
                        </p>
                    </div>

                    {/* Limit amount */}
                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-ink">
                            Limit amount
                        </label>
                        <div className="flex items-center rounded-lg border border-border px-3 focus-within:border-brand">
                            <input
                                type="number"
                                min="1"
                                step="1"
                                value={limit}
                                onChange={(e) => setLimit(e.target.value)}
                                placeholder="30000"
                                required
                                className="w-full py-2.5 text-sm font-semibold text-ink outline-none"
                            />
                            <span className="text-[10px] text-muted">MMK</span>
                        </div>
                        <p className="mt-1 text-[10px] text-muted">
                            Spending is calculated automatically from your transactions.
                        </p>
                    </div>

                    {/* Date */}
                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-ink">
                            Date
                        </label>
                        <div className="relative">
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                                className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-xs text-ink outline-none focus:border-brand"
                            />
                        </div>
                    </div>

                    {/* Note */}
                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-ink">
                            Note (optional)
                        </label>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            rows={3}
                            placeholder="Add a note..."
                            className="w-full resize-none rounded-lg border border-border px-3 py-2.5 text-xs outline-none focus:border-brand"
                        ></textarea>
                    </div>

                    {/* Information */}
                    <div className="flex items-center gap-2">
                        <Info size={13} className="shrink-0 text-muted" />
                        <p className="text-[10px] text-muted">
                            This is a record only. No money will be moved.
                        </p>
                    </div>

                    {/* Form buttons */}
                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={closeModal}
                            className="rounded-lg border border-border px-4 py-2.5 text-xs font-medium text-muted transition-colors hover:bg-background"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-lg bg-brand px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-brand-dark"
                        >
                            {initialBudget ? "Save changes" : "Save budget"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BudgetModal;