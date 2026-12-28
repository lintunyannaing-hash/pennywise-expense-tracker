import { useRef, useState, useEffect } from "react";
import Sidebar, { MobileBottomNav } from "./Sidebar";
import { Link, Outlet, useLocation } from "react-router";
import {
    AlertTriangle,
    Bell,
    CalendarDays,
    WalletCards,
    LayoutDashboard,
    ArrowLeftRight,
    Wallet,
    User,
} from "lucide-react";
import { useMonth } from "../context/MonthContext";
import { fetchBudgets } from "../api/budgetApi";
import { formatCurrency } from "../utils/formatCurrency";

// For Title and Icon in Header
const ROUTE_META: Record<string, { title: string; icon: typeof WalletCards }> = {
    "/":             { title: "Dashboard",    icon: LayoutDashboard },
    "/transactions": { title: "Transactions", icon: ArrowLeftRight },
    "/budgets":      { title: "Budgets",      icon: Wallet },
    "/profile":      { title: "Profile",      icon: User },
};

const AppLayout = () => {
    const [showNotifications, setShowNotifications] = useState(false);
    const { selectedMonth, setSelectedMonth } = useMonth();
    const monthInputRef = useRef<HTMLInputElement>(null);

    // Route meta (title + icon) based on current path
    const location = useLocation();

    useEffect(() => {
        setShowNotifications(false);
    }, [location.pathname]);

    const meta = ROUTE_META[location.pathname] ?? {
        title: "Pennywise",
        icon: WalletCards,
    };
    const HeaderIcon = meta.icon;

    // Over-budget list (current month)
    const [overBudget, setOverBudget] = useState<
        { title: string; over: number; spent: number; limit: number }[]
    >([]);

    useEffect(() => {
        fetchBudgets()
            .then((budgets) => {
                const now = new Date();
                const currentMonthPrefix = `${now.getFullYear()}-${String(
                    now.getMonth() + 1
                ).padStart(2, "0")}`;

                const list = budgets
                    .filter((b) => {
                        const d = new Date(b.date);
                        const key = `${d.getUTCFullYear()}-${String(
                            d.getUTCMonth() + 1
                        ).padStart(2, "0")}`;
                        return key === currentMonthPrefix && b.spent > b.limit;
                    })
                    .map((b) => ({
                        title: b.title,
                        spent: b.spent,
                        limit: b.limit,
                        over: b.spent - b.limit,
                    }))
                    .sort((a, b) => b.over - a.over);

                setOverBudget(list);
            })
            .catch(() => {
                setOverBudget([]);
            });
    }, []);

    // Click-outside to close
    const bellRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!showNotifications) return;

        const handleClick = (e: MouseEvent) => {
            const target = e.target as Node;
            if (
                !bellRef.current?.contains(target) &&
                !panelRef.current?.contains(target)
            ) {
                setShowNotifications(false);
            }
        };

        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [showNotifications]);

    return (
        <div className="flex min-h-screen bg-background">
            <Sidebar />

            <main className="min-w-0 flex-1 pb-20 lg:pb-0">
                {/* Shared top bar — `relative` so the dropdown can anchor to it */}
                <header className="relative sticky top-0 z-30 flex h-16 w-full shrink-0 items-center justify-between border-b border-border bg-white px-4 sm:px-8">
                    {/* Left: brand/icon on mobile, page title on sm+ */}
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white lg:hidden">
                            <HeaderIcon size={17} />
                        </div>
                        <h2 className="hidden text-sm font-semibold text-ink sm:block">
                            {meta.title}
                        </h2>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-5">
                        {/* Month Selector */}
                        <div className="relative inline-flex items-center">
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    const input = monthInputRef.current;
                                    if (!input) return;
                                    if (typeof input.showPicker === "function") {
                                        try {
                                            input.showPicker();
                                            return;
                                        } catch (error) {
                                            console.log("Error in selecting month", error);
                                        }
                                    }
                                    input.focus();
                                    input.click();
                                }}
                                className="inline-flex items-center gap-2 rounded-lg border border-border px-2.5 py-2 text-xs text-ink hover:bg-background sm:px-3"
                            >
                                <CalendarDays size={15} className="text-muted" />
                                <span className="hidden sm:inline">
                                    {new Date(
                                        selectedMonth + "-15T12:00:00"
                                    ).toLocaleDateString("en-GB", {
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </span>
                            </button>
                            <input
                                ref={monthInputRef}
                                type="month"
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(e.target.value)}
                                className="sr-only"
                                tabIndex={-1}
                            />
                        </div>

                        {/* Notifications — bell + dot */}
                        <div className="relative" ref={bellRef}>
                            <button
                                aria-label="Notifications"
                                onClick={() =>
                                    setShowNotifications(!showNotifications)
                                }
                                className="relative rounded-lg p-2 text-muted transition-colors hover:bg-background hover:text-ink"
                            >
                                <Bell size={18} />
                                {overBudget.length > 0 && (
                                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                                )}
                            </button>
                        </div>

                        {/* Profile */}
                        <Link to={"/profile"} aria-label="Profile">
                            <button className="flex items-center gap-2 text-right">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-light text-xs font-semibold text-brand sm:hidden">
                                    YN
                                </div>
                                <div className="hidden sm:block">
                                    <p className="text-xs font-semibold text-ink">
                                        Yan Naing
                                    </p>
                                    <p className="text-[10px] text-muted">
                                        Personal account
                                    </p>
                                </div>
                            </button>
                        </Link>
                    </div>

                    {/* Notifications panel — inside the sticky header
                        Mobile (<sm): fixed under the header (floats)
                        sm+: absolute, anchored to the header → follows it on scroll */}
                    {showNotifications && (
                        <div
                            ref={panelRef}
                            className="fixed inset-x-4 top-16 z-40 sm:absolute sm:inset-x-auto sm:right-8 sm:top-16 sm:w-72"
                        >
                            <div className="rounded-xl border border-border bg-white p-4 shadow-lg">
                                <p className="text-sm font-semibold text-ink">
                                    Notifications
                                </p>

                                {overBudget.length === 0 ? (
                                    <p className="mt-2 text-xs leading-5 text-muted">
                                        You're all caught up — no budgets are over
                                        their limit this month.
                                    </p>
                                ) : (
                                    <ul className="mt-2 space-y-2">
                                        {overBudget.map((b) => (
                                            <li
                                                key={b.title}
                                                className="flex items-start gap-2 rounded-lg bg-red-50 px-2.5 py-2"
                                            >
                                                <AlertTriangle
                                                    size={14}
                                                    className="mt-0.5 shrink-0 text-red-500"
                                                />
                                                <div>
                                                    <p className="text-xs font-semibold text-red-600">
                                                        {b.title} is over budget
                                                    </p>
                                                    <p className="mt-0.5 text-[10px] text-muted">
                                                        {formatCurrency(b.spent)} /{" "}
                                                        {formatCurrency(b.limit)} MMK
                                                        — over by{" "}
                                                        {formatCurrency(b.over)} MMK
                                                    </p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    )}
                </header>

                {/* Current route page */}
                <Outlet />
            </main>

            {/* Mobile bottom nav */}
            <MobileBottomNav />
        </div>
    );
};

export default AppLayout;