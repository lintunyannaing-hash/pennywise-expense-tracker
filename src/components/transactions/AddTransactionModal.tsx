import { useState } from "react";

import {
    X,
    ArrowDown,
    ArrowUp,
    CalendarDays,
    Info,
} from "lucide-react";

import type { Dispatch, SetStateAction, FormEvent } from "react";

// Types

type TransactionKind = 'Expense' | 'Income';

interface TransactionFormData {
    type: TransactionKind;
    title: string;
    amount: number;
    category: string;
    paymentMethod: string;
    date: string;
    note: string;
};

interface AddTransactionModalProps {
    showAddTransaction: boolean;
    setShowAddTransaction: Dispatch<SetStateAction<boolean>>;
    onSave?: (transaction: TransactionFormData) => void;
};
const AddTransactionModal = ({ 
    showAddTransaction, 
    setShowAddTransaction,
    onSave,
}: AddTransactionModalProps) => {

    // Form states
    const [type, setType] = useState<TransactionKind>('Expense');
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');
    const [paymentMethod, setPaymentMethod] = useState('KBZPay');
    const [date, setDate] = useState(2026-12-11);
    const [note, setNote] = useState('');

    // Important: hide modal when closed
    if(!showAddTransaction){
        return null;
    };

    // Close modal
    const closeModal = () => {
        setShowAddTransaction(false);
    };

    // Submit Form
    const handleSubmit = (event: FormEvent<HTMLFormElement>)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-start justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-ink">
                        Add transaction
                    </h2>
                    <p className="mt-1 text-xs text-muted">
                        Record a new income or expense.
                    </p>
                </div>

                <button
                    onClick={() => setShowAddTransaction(false)}
                    aria-label="close"
                    className="rounded-lg p-1.5 text-muted hover:bg-background"
                >
                    <X size={18} />
                </button>
            </div>

            <form
                onSubmit={(event) => {
                event.preventDefault()
                setShowAddTransaction(false)
                }}
                className="space-y-4"
            >
                <div>
                    <label className="mb-1.5 block text-xs font-medium text-ink">
                        Transaction title
                    </label>
                    <input 
                        placeholder="e.g. Weekly groceries"
                        className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brand"
                        required
                    />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-ink">
                            Amount (MMK)
                        </label>
                        <input
                            required
                            type="number"
                            min="1"
                            placeholder="85000"
                            className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brand"
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => setShowAddTransaction(false)}
                            className="rounded-lg border border-border px-4 py-2.5 text-xs font-medium text-muted hover:bg-background"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="rounded-lg bg-brand px-4 py-2.5 text-xs font-medium text-white hover:bg-brand-dark"
                        >
                            Save transaction
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddTransactionModal