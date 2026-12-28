import { createContext, useContext, useState, type ReactNode } from "react";

interface MonthContextValue {
    /** "YYYY-MM" — always set; defaults to the current month */
    selectedMonth: string;
    setSelectedMonth: (month: string) => void;
}

const MonthContext = createContext<MonthContextValue | undefined>(undefined);

const currentMonthKey = (): string => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

export function MonthProvider({ children }: { children: ReactNode }) {
    const [selectedMonth, setSelectedMonth] = useState<string>(currentMonthKey);

    return (
        <MonthContext.Provider value={{ selectedMonth, setSelectedMonth }}>
            {children}
        </MonthContext.Provider>
    );
}

export function useMonth(): MonthContextValue {
    const ctx = useContext(MonthContext);
    if (!ctx) {
        throw new Error("useMonth must be used inside <MonthProvider>");
    }
    return ctx;
}