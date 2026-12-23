
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    CalendarDays,
    Wallet,
    ShieldCheck,
    LockKeyhole,
    CreditCard,
    Globe2,
    BadgeCheck,
    Pencil,
} from "lucide-react";

// Dummy user information
const user = {
    firstName: "Yan",
    lastName: "Naing Lin",
    fullName: "Yan Naing Lin",
    email: "yannainglin@example.com",
    phone: "+95 653 450 977",
    location: "Yangon, Myanmar",
    accountType: "Personal Account",
    memberSince: "December 2026",
    currency: "Myanmar Kyat (MMK)",
    language: "English",
    passwordUpdated: "Not available",
};

interface InfoFieldProps {
    label: string;
    value: string;
    icon: React.ElementType;
}

const InfoField = ({ label, value, icon: Icon }: InfoFieldProps) => {
    return (
        <div className="flex items-start gap-3 rounded-xl border border-border p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-muted">
                <Icon size={17} />
            </div>

            <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted">
                    {label}
                </p>

                <p className="mt-1 break-words text-sm font-semibold text-ink">
                    {value}
                </p>
            </div>
        </div>
    );
};

const Profile = () => {
    return (
        <div className="mx-auto max-w-[1400px] p-5 sm:p-8">

            {/* Page heading */}
            <div className="mb-7">
                <h1 className="text-2xl font-bold tracking-tight text-ink">
                    My Profile
                </h1>

                <p className="mt-2 text-sm text-muted">
                    Manage your personal information and account details.
                </p>
            </div>

            {/* Profile header */}
            <section className="mb-5 overflow-hidden rounded-xl border border-border bg-white shadow-sm">

                {/* Decorative header background */}
                <div className="h-24 bg-linear-to-r from-brand-light via-[#e8f5ef] to-background" />

                <div className="px-5 pb-5 sm:px-7">

                    <div className="-mt-11 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                        {/* Avatar and user details */}
                        <div className="flex flex-wrap items-end gap-4">

                            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-brand text-3xl font-bold text-white shadow-sm">
                                Yan
                            </div>

                            <div className="pb-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h2 className="text-xl font-bold text-ink">
                                        {user.fullName}
                                    </h2>

                                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-2 py-1 text-[10px] font-semibold text-brand">
                                        <BadgeCheck size={12} />
                                        Active
                                    </span>
                                </div>

                                <p className="mt-1 text-xs text-muted">
                                    {user.email}
                                </p>

                                <p className="mt-1 text-xs font-medium text-brand">
                                    {user.accountType}
                                </p>
                            </div>
                        </div>

                        {/* Edit profile visual placeholder */}
                        <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-xs font-medium text-muted">
                            <Pencil size={14} />
                            Edit profile
                        </div>

                    </div>
                </div>
            </section>

            {/* Main content */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

                {/* Personal information */}
                <section className="rounded-xl border border-border bg-white p-5 shadow-sm lg:col-span-2">

                    <div className="mb-5">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-light text-brand">
                                <UserRound size={17} />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-ink">
                                    Personal Information
                                </h3>

                                <p className="mt-0.5 text-[10px] text-muted">
                                    Your personal details and contact information.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        <InfoField
                            label="First name"
                            value={user.firstName}
                            icon={UserRound}
                        />

                        <InfoField
                            label="Last name"
                            value={user.lastName}
                            icon={UserRound}
                        />

                        <InfoField
                            label="Email address"
                            value={user.email}
                            icon={Mail}
                        />

                        <InfoField
                            label="Phone number"
                            value={user.phone}
                            icon={Phone}
                        />

                        <div className="sm:col-span-2">
                            <InfoField
                                label="Location"
                                value={user.location}
                                icon={MapPin}
                            />
                        </div>

                    </div>
                </section>

                {/* Account information */}
                <section className="rounded-xl border border-border bg-white p-5 shadow-sm">

                    <div className="mb-5 flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-light text-brand">
                            <Wallet size={17} />
                        </div>

                        <div>
                            <h3 className="text-sm font-bold text-ink">
                                Account Information
                            </h3>

                            <p className="mt-0.5 text-[10px] text-muted">
                                Your account details.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">

                        <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background text-muted">
                                <Wallet size={16} />
                            </div>

                            <div>
                                <p className="text-[10px] text-muted">
                                    Account type
                                </p>

                                <p className="mt-1 text-xs font-semibold text-ink">
                                    {user.accountType}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background text-muted">
                                <CalendarDays size={16} />
                            </div>

                            <div>
                                <p className="text-[10px] text-muted">
                                    Member since
                                </p>

                                <p className="mt-1 text-xs font-semibold text-ink">
                                    {user.memberSince}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background text-muted">
                                <CreditCard size={16} />
                            </div>

                            <div>
                                <p className="text-[10px] text-muted">
                                    Preferred currency
                                </p>

                                <p className="mt-1 text-xs font-semibold text-ink">
                                    {user.currency}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background text-muted">
                                <Globe2 size={16} />
                            </div>

                            <div>
                                <p className="text-[10px] text-muted">
                                    Language
                                </p>

                                <p className="mt-1 text-xs font-semibold text-ink">
                                    {user.language}
                                </p>
                            </div>
                        </div>

                    </div>
                </section>

                {/* Security section */}
                <section className="rounded-xl border border-border bg-white p-5 shadow-sm lg:col-span-3">

                    <div className="mb-5 flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-light text-brand">
                            <ShieldCheck size={17} />
                        </div>

                        <div>
                            <h3 className="text-sm font-bold text-ink">
                                Security
                            </h3>

                            <p className="mt-0.5 text-[10px] text-muted">
                                Information about your account security.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                        {/* Password */}
                        <div className="flex items-center justify-between gap-3 rounded-xl border border-border p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-background text-muted">
                                    <LockKeyhole size={18} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-ink">
                                        Password
                                    </p>

                                    <p className="mt-1 text-[10px] text-muted">
                                        {user.passwordUpdated}
                                    </p>
                                </div>
                            </div>

                            <span className="shrink-0 rounded-md bg-background px-2 py-1 text-[10px] font-medium text-muted">
                                Not set
                            </span>
                        </div>

                        {/* Account protection */}
                        <div className="flex items-center justify-between gap-3 rounded-xl border border-border p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand">
                                    <ShieldCheck size={18} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-ink">
                                        Account protection
                                    </p>

                                    <p className="mt-1 text-[10px] text-muted">
                                        Authentication setup pending.
                                    </p>
                                </div>
                            </div>

                            <span className="shrink-0 rounded-md bg-amber-50 px-2 py-1 text-[10px] font-medium text-amber-700">
                                Pending
                            </span>
                        </div>

                    </div>
                </section>

            </div>

            {/* Footer */}
            <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted">
                <p>Your financial journey, your information.</p>
                <p>Pennywise Personal Finance Tracker</p>
            </footer>

        </div>
    );
};

export default Profile;
