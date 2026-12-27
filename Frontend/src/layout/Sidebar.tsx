import {
    LayoutDashboard,
    ArrowLeftRight,
    Wallet,
    User,
    WalletCards,
} from "lucide-react";

import { NavLink } from "react-router";

const navigationItems = [
    { label: "Dashboard", path: "/", icon: LayoutDashboard },
    { label: "Transactions", path: "/transactions", icon: ArrowLeftRight },
    { label: "Budgets", path: "/budgets", icon: Wallet },
    { label: "Profile", path: "/profile", icon: User },
];

function Sidebar() {
    return (
        <aside className="sticky top-0 hidden h-screen w-16 shrink-0 flex-col overflow-y-auto border-r border-border bg-white px-2 py-6 lg:flex lg:w-56 lg:px-4">
            {/* Brand */}
            <div className="mb-10 flex items-center justify-center gap-2 lg:justify-start lg:px-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
                    <WalletCards size={19} />
                </div>
                <span className="hidden text-lg font-bold tracking-tight text-ink lg:block">
                    pennywise
                </span>
            </div>

            {/* Navigation */}
            <div>
                <p className="mb-3 hidden px-2 text-[10px] font-semibold uppercase tracking-wider text-muted lg:block">
                    Workspace
                </p>
                <nav className="space-y-1">
                    {navigationItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.label}
                                to={item.path}
                                end={item.path === "/"}
                                title={item.label}
                                aria-label={item.label}
                                className={({ isActive }) =>
                                    `flex w-full items-center justify-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors lg:justify-start ${
                                        isActive
                                            ? "bg-brand-light text-brand"
                                            : "text-muted hover:bg-background hover:text-ink"
                                    }`
                                }
                            >
                                <Icon size={18} className="shrink-0" />
                                <span className="hidden lg:block">{item.label}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom information */}
            <div className="mt-auto">
                <div className="hidden rounded-xl bg-background p-3 lg:block">
                    <WalletCards size={18} className="mb-2 text-brand" />
                    <p className="text-xs font-semibold text-ink">Your money. Your pace.</p>
                    <p className="mt-1 text-xs leading-5 text-muted">
                        Track it yourself. No bank connections needed.
                    </p>
                </div>
                <div className="mt-6 hidden px-2 lg:block">
                    <p className="text-xs font-semibold text-ink">Personal workspace</p>
                    <p className="mt-2 text-xs text-muted">MMK · Myanmar Kyat</p>
                </div>
            </div>
        </aside>
    );
}

/** Mobile bottom navigation — visible only below lg */
export function MobileBottomNav() {
    return (
        <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-border bg-white px-2 py-2 lg:hidden">
            {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        end={item.path === "/"}
                        aria-label={item.label}
                        className={({ isActive }) =>
                            `flex flex-1 flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-medium transition-colors ${
                                isActive
                                    ? "text-brand"
                                    : "text-muted hover:text-ink"
                            }`
                        }
                    >
                        <Icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
}

export default Sidebar;