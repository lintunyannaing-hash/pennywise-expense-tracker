import { useState } from "react";
import Sidebar from './Sidebar';

import {
    Bell,
    CalendarDays,
    ChevronDown,
    UserRound,
    Settings,
} from 'lucide-react';

import { Outlet } from 'react-router';

const AppLayout = () => {

    const [showProfile, setShowProfile] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showMonthPicker, setShowMonthPicker] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState("December 2026");

    const months = [
        'September 2026',
        'October 2026',
        'November 2026',
        'December 2026',
    ];

    return(
        <div className="flex min-h-screen bg-background">
            <Sidebar />
            <main className="min-w-0 flex-1">
                {/* Shared top bar */}
                <header className="sticky top-0 z-50 flex h-[66px] w-full shrink-0 items-center justify-between
                border-b border-border bg-white px-5 sm:px-8">
                    <h2 className="text-sm font-semibold text-ink">
                        Dashboard
                    </h2>

                    <div className="flex items-center gap-3 sm:gap-5">
                        {/* Month selector */}
                        <div className="relative">
                            <button
                                onClick={() => setShowMonthPicker(!showMonthPicker)}
                                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-ink hover:bg-background"
                            >
                                <CalendarDays size={15} className="text-muted" />
                                <span>{selectedMonth}</span>
                                <ChevronDown size={13} className="text-muted" />
                            </button>

                            {showMonthPicker && (
                                <div className="absolute right-0 top-11 z-30 w-40 rounded-lg border border-border bg-white p-2 shadow-lg">
                                    {months.map((month) => (
                                        <button
                                            key={month}
                                            onClick={() => {
                                                setSelectedMonth(month)
                                                setShowMonthPicker(false)
                                            }}
                                            className="w-full rounded-md px-3 py-2 text-left text-xs text-ink hover:bg-background"
                                        >
                                            {month}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Notifications */}
                        <div className="relative">
                            <button
                                aria-label="Notifications"
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="relative rounded-lg p-2 text-muted transition-colors hover:bg-background hover:text-ink"
                            >
                                <Bell size={18} />

                                {/* Show red dot when notifications were received
                                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                                */}
                            </button>

                            {showNotifications && (
                                <div className="absolute right-0 top-11 z-30 w-64 rounded-xl border border-border bg-white p-4 shadow-lg">
                                <p className="text-sm font-semibold text-ink">
                                    Notifications
                                </p>
                                <p className="mt-2 text-xs leading-5 text-muted">
                                    Your Shopping budget has exceeded its monthly limit.
                                </p>
                                </div>
                            )}
                        </div>

                        {/* Profile */}
                        <div className="relative">
                            <button
                                onClick={() => setShowProfile(!showProfile)}
                                className="flex items-center gap-2 text-right"
                            >
                                <div>
                                    <p className="text-xs font-semibold text-ink">
                                        Thiri Win
                                    </p>
                                    <p className="text-[10px] text-muted">
                                        Personal account
                                    </p>
                                </div>
                                <ChevronDown size={14} className="text-muted" />
                            </button>

                            {showProfile && (
                                <div className="absolute right-0 top-11 z-30 w-40 rounded-lg border border-border bg-white p-2 shadow-lg">
                                <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-ink hover:bg-background">
                                    <UserRound size={14} />
                                    My profile
                                </button>
                                <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-ink hover:bg-background">
                                    <Settings size={14} />
                                    Settings
                                </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Current route page */}
                <Outlet />
            </main>
    </div>
    )
}

export default AppLayout;