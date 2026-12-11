import { useState } from "react";

import {
    X,
    ArrowDown,
    ArrowUp,
    CalendarDays,
    Info,
} from "lucide-react";

import type { Dispatch, SetStateAction, SubmitEvent } from "react";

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
    const [date, setDate] = useState('2026-12-11');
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
    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const transaction: TransactionFormData = {
            type,
            title,
            amount: Number(amount),
            category,
            paymentMethod,
            date,
            note,
        };

        onSave?.(transaction);

        console.log('New transaction:', transaction);

        closeModal();
    };

    const categories = type === 'Expense'
        ? ['Food', 'Transport', 'Shopping', 'Education', 'Bills', 'Other']
        : ['Salary', 'Freelance', 'Business', 'Investment', 'Other']
    ;

    const paymentOption = ['KBZPay', 'WavePay', 'Cash', 'Bank Transfer', 'Card'];

    return(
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
                        <h2 className="text-lg font-semibold text-ink">Add transaction</h2>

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

                {/* Transaction Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Transaction Type */}
                    <div>
                        <label className="mb-2 block text-xs font-medium text-ink">
                            Transaction type
                        </label>

                        <div className="grid grid-cols-2 gap-2 rounded-lg bg-background p-1">

                            <button
                                type="button"
                                onClick={() => {
                                    setType('Expense')
                                    setCategory('Food')
                                }}
                                className={`flex items-center justify-center gap-2 rounded-md py-2 text-xs font-medium transition-colors ${
                                    type === 'Expense'
                                        ? 'bg-white  text-red-500 shadow-sm'
                                        : 'text-muted hover:text-ink'
                                    }`}
                            >
                                <ArrowDown size={14} />
                                Expense
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setType('Income');
                                    setCategory('Salary')
                                }}
                                className={`flex items-center justify-center gap-2 rounded-md py-2 text-xs font-medium transition-colors ${
                                    type === 'Income'
                                        ? 'bg-white text-brand shadow-sm'
                                        : 'text-muted hover:text-ink'
                                    }`}
                            >
                                <ArrowUp size={14} />
                                Income
                            </button>
                        </div>
                    </div>

                    {/* Transition title */}
                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-ink">
                            Transition title
                        </label>

                        <input 
                            type="text" 
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            placeholder="e.g. Weekly groceries"
                            required
                            className="w-full rounded-lg border border-border px-3 py-2.5 text-xs outline-none transition-colors focus:border-brand"
                        />
                    </div>

                    {/* Amount */}
                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-ink">
                            Amount
                        </label>

                        <div className="flex items-center rounded-lg border border-border px-3 focus-within:border-brand">
                            <input 
                                type="number" 
                                min="1"
                                step="1"
                                value={amount}
                                onChange={e => setAmount(e.target.value)}
                                placeholder="85000"
                                required
                                className="w-full py-2.5 text-sm font-semibold text-ink outline-none"
                            />
                            <span className="text-[10px] text-muted">
                                MMK
                            </span>
                        </div>

                        <p className="mt-1.5 text-[10px] text-muted">
                            Enter an amount in Myanmar Kyat (MMK).
                        </p>
                    </div>

                    {/* Category and payment method */}
                    <div className="grid grid-cols-2 gap-3">

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-ink">
                                Category
                            </label>

                            <select
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                                className="w-full rounded-lg border border-border bg-white px-2 py-2.5 text-xs outline-none focus:border-brand"
                            >
                                {categories.map((item) => (
                                    <option value="item" key={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-ink">
                                Payment method
                            </label>

                            <select
                                value={paymentMethod}
                                onChange={e => setPaymentMethod(e.target.value)}
                                className="w-full rounded-lg border border-border bg-white px-2 py-2.5 text-xs outline-none focus:border-brand"
                            >
                                {paymentOption.map((item) => (
                                    <option value={item} key={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>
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
                                onChange={e => setDate(e.target.value)}
                                required
                                className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-xs text-ink outline-none focus:border-brand"
                            />
                            
                            <CalendarDays
                                size={14}
                                className="pointer-events-none absolute right-3 top-1/2 -traslate-y-1/2 text-muted"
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
                            onChange={e => setNote(e.target.value)}
                            rows={3}
                            placeholder="Add a note..."
                            className="w-full resize-none rounded-lg border border-border px-3 py-2.5 text-xs outline-none focus:border-brand"
                        ></textarea>
                    </div>

                    {/* information */}
                    <div className="flex items-center gap-2">
                        <Info size={13} className="shrink-0 text-muted" /> 

                        <p className="text-[10px] text-muted">
                            This is a record only. No money will be moved.
                        </p>
                    </div>

                    {/* form buttons */}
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
                            Save transitions
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddTransactionModal;

