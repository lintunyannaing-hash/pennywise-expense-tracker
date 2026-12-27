import { useRef, useState } from "react";
import Sidebar, { MobileBottomNav } from "./Sidebar";
import { Link, Outlet } from "react-router";
import { Bell, CalendarDays, WalletCards } from "lucide-react";

const AppLayout = () => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState("");
    const monthInputRef = useRef<HTMLInputElement>(null);

    const getCurrentTime = (): string => {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.toLocaleDateString("en-US", { month: "long" });
        return `${month} ${year}`;
    };

    return (
        <div className="flex min-h-screen bg-background">
            <Sidebar />

            <main className="min-w-0 flex-1 pb-20 lg:pb-0">
                {/* Shared top bar */}
                <header className="sticky top-0 z-30 flex h-16 w-full shrink-0 items-center justify-between border-b border-border bg-white px-4 sm:px-8">
                    {/* Left: brand on mobile, page title on sm+ */}
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white lg:hidden">
                            <WalletCards size={17} />
                        </div>
                        <h2 className="hidden text-sm font-semibold text-ink sm:block">
                            Dashboard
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
                                    {selectedMonth
                                        ? new Date(selectedMonth + "-15T12:00:00").toLocaleDateString(
                                            "en-GB",
                                            { month: "long", year: "numeric" }
                                        )
                                        : getCurrentTime()}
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

                        {/* Notifications — hidden on mobile */}
                        <div className="relative hidden sm:block">
                            <button
                                aria-label="Notifications"
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="relative rounded-lg p-2 text-muted transition-colors hover:bg-background hover:text-ink"
                            >
                                <Bell size={18} />
                                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                            </button>
                            {showNotifications && (
                                <div className="absolute right-0 top-11 z-30 w-64 rounded-xl border border-border bg-white p-4 shadow-lg">
                                    <p className="text-sm font-semibold text-ink">Notifications</p>
                                    <p className="mt-2 text-xs leading-5 text-muted">
                                        Your Shopping budget has exceeded its monthly limit.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Profile — compact avatar on mobile, full text on sm+ */}
                        <Link to={"/profile"} aria-label="Profile">
                            <button className="flex items-center gap-2 text-right">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-light text-xs font-semibold text-brand sm:hidden">
                                    YN
                                </div>
                                <div className="hidden sm:block">
                                    <p className="text-xs font-semibold text-ink">Yan Naing</p>
                                    <p className="text-[10px] text-muted">Personal account</p>
                                </div>
                            </button>
                        </Link>
                    </div>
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