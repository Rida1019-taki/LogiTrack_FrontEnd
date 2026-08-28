import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Building2,
    Package,
    ShoppingCart,
    Users,
    FileJson,
    Menu,
    X,
    LogOut,
    UserCircle,
    ChevronDown,
    Bell
} from "lucide-react";

const mainLinks = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/orders", label: "Commandes", icon: ShoppingCart },
    { to: "/clients", label: "Clients", icon: Building2 },
    { to: "/products", label: "Produits", icon: Package }
];

const pillActive =
    "bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_6px_16px_-6px_rgba(15,23,42,0.10)] ring-1 ring-slate-900/[0.06]";

const pillIdle =
    "text-slate-500 group-hover:bg-slate-900/[0.04] group-hover:text-slate-800";

export default function Navbar() {
    const nom = localStorage.getItem("nom");
    const prenom = localStorage.getItem("prenom");
    const role = localStorage.getItem("role");

    const initiales =
        nom && prenom
            ? `${nom.charAt(0)}${prenom.charAt(0)}`.toUpperCase()
            : nom
                ? nom.charAt(0).toUpperCase()
                : "U";

    const navigate = useNavigate();
    const location = useLocation();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [moreOpen, setMoreOpen] = useState(false);

    const profileRef = useRef(null);
    const moreRef = useRef(null);

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    // Auto-close sur changement de route
    useEffect(() => {
        setMobileMenuOpen(false);
        setProfileOpen(false);
        setMoreOpen(false);
    }, [location.pathname]);

    // Click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setProfileOpen(false);
            }
            if (moreRef.current && !moreRef.current.contains(event.target)) {
                setMoreOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-900/[0.06] bg-white/70 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_-18px_rgba(15,23,42,0.14)] backdrop-blur-xl">
            <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">

                {/* Branding */}
                <div className="flex min-w-0 shrink-0 items-center lg:w-64">
                    <NavLink to="/dashboard" className="flex shrink-0 items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_4px_12px_-4px_rgba(30,58,95,0.45)] ring-1 ring-inset ring-white/20">
                            <span className="text-[13px] font-bold leading-none tracking-[0.12em]">LT</span>
                        </span>
                        <span className="hidden text-[16.5px] font-bold tracking-tight text-slate-900 md:block">
                            LogiTrack<span className="text-brand-600">.</span>
                        </span>
                    </NavLink>
                    <span className="ml-auto hidden h-5 w-px bg-slate-900/[0.07] lg:block" />
                </div>

                {/* Navigation principale (Desktop / Tablet) */}
                <nav aria-label="Navigation principale" className="hidden h-full flex-1 items-center justify-center gap-0.5 md:flex xl:gap-1">
                    {mainLinks.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className="group relative flex h-full items-center focus:outline-none"
                        >
                            {({ isActive }) => (
                                <>
                                    <span className={`flex h-[38px] items-center rounded-[11px] px-3.5 text-[13.5px] font-medium transition-all duration-300 lg:px-4 ${isActive ? pillActive : pillIdle}`}>
                                        {label}
                                    </span>
                                    <span className={`absolute bottom-0 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-brand-600 transition-all duration-300 ${isActive ? "opacity-100" : "opacity-0"}`} />
                                </>
                            )}
                        </NavLink>
                    ))}

                    {/* Dropdown "Plus" (Admin Only) */}
                    {role === "ADMIN" && (
                        <div className="relative flex h-full items-center" ref={moreRef}>
                            <button
                                type="button"
                                onClick={() => setMoreOpen((v) => !v)}
                                aria-haspopup="menu"
                                aria-expanded={moreOpen}
                                className="group relative flex h-full items-center focus:outline-none"
                            >
                                <span className={`flex h-[38px] items-center gap-1.5 rounded-[11px] px-3.5 text-[13.5px] font-medium transition-all duration-300 lg:px-4 ${moreOpen ? pillActive : pillIdle}`}>
                                    Plus
                                    <ChevronDown className={`h-[14px] w-[14px] transition-transform duration-300 ${moreOpen ? "rotate-180 text-slate-500" : "text-slate-400"}`} />
                                </span>
                                <span className={`absolute bottom-0 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-brand-600 transition-all duration-300 ${moreOpen ? "opacity-100" : "opacity-0"}`} />
                            </button>

                            {moreOpen && (
                                <div className="absolute left-0 right-0 top-full mx-auto mt-3 w-60 rounded-2xl border border-slate-900/[0.06] bg-white/95 p-1.5 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)] backdrop-blur-xl animate-dropdown-in">
                                    <p className="px-3 pb-1.5 pt-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                                        Administration
                                    </p>
                                    <NavLink
                                        to="/users"
                                        className={({ isActive }) =>
                                            `flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                                                isActive
                                                    ? "bg-slate-50 text-slate-900"
                                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                            }`
                                        }
                                    >
                                        <Users className="h-4 w-4 text-slate-400" />
                                        Utilisateurs
                                    </NavLink>
                                    <a
                                        href="http://localhost:8080/swagger-ui/index.html"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[13.5px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                                    >
                                        <FileJson className="h-4 w-4 text-slate-400" />
                                        API Swagger
                                    </a>
                                </div>
                            )}
                        </div>
                    )}
                </nav>

                {/* Actions & Profil */}
                <div className="flex min-w-0 shrink-0 items-center justify-end lg:w-64">
                    <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">

                        {/* Notifications */}
                        <button
                            type="button"
                            aria-label="Notifications"
                            className="relative hidden h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors duration-200 hover:bg-slate-900/[0.04] hover:text-slate-600 focus:outline-none sm:flex"
                        >
                            <Bell className="h-[18px] w-[18px]" strokeWidth={2} />
                            <span className="absolute right-[9px] top-[9px] h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
                        </button>

                        <span className="hidden h-6 w-px bg-slate-900/[0.07] sm:block" />

                        {/* Profil utilisateur */}
                        <div className="relative" ref={profileRef}>
                            <button
                                type="button"
                                onClick={() => setProfileOpen((v) => !v)}
                                aria-haspopup="menu"
                                aria-expanded={profileOpen}
                                className="flex h-[42px] items-center gap-2.5 rounded-full bg-white/80 pl-1.5 pr-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] ring-1 ring-slate-900/[0.06] transition-all duration-300 hover:bg-white hover:shadow-[0_8px_20px_-8px_rgba(15,23,42,0.16)] hover:ring-slate-900/10 focus:outline-none sm:pr-3 lg:pr-2.5"
                            >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-[12px] font-bold text-white shadow-sm">
                                    {initiales}
                                </span>
                                <span className="hidden items-center gap-1.5 text-[13.5px] font-semibold text-slate-700 lg:flex">
                                    {nom} {prenom}
                                    <ChevronDown className={`h-[14px] w-[14px] text-slate-400 transition-transform duration-300 ${profileOpen ? "rotate-180" : ""}`} />
                                </span>
                            </button>

                            {profileOpen && (
                                <div className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-slate-900/[0.06] bg-white/95 p-2 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)] backdrop-blur-xl animate-dropdown-in">
                                    <div className="flex items-center gap-3 px-2 pb-2.5 pt-1.5">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-[13px] font-bold text-white shadow-sm">
                                            {initiales}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-[14px] font-semibold text-slate-900">{nom} {prenom}</p>
                                            <span className="mt-1 inline-block rounded-md bg-brand-50 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-brand-700 ring-1 ring-inset ring-brand-600/20">
                                                {role}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="mx-2 h-px bg-slate-100" />
                                    <div className="p-1">
                                        <NavLink
                                            to="/profile"
                                            className={({ isActive }) =>
                                                `flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                                                    isActive
                                                        ? "bg-slate-50 text-slate-900"
                                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                                }`
                                            }
                                        >
                                            <UserCircle className="h-4 w-4 text-slate-400" />
                                            Mon Profil
                                        </NavLink>
                                        <button
                                            type="button"
                                            onClick={logout}
                                            className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[13.5px] font-medium text-rose-600 transition-colors hover:bg-rose-50"
                                        >
                                            <LogOut className="h-4 w-4" />
                                            Déconnexion
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen((v) => !v)}
                            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-colors duration-200 hover:bg-slate-900/[0.04] hover:text-slate-800 focus:outline-none md:hidden"
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {mobileMenuOpen && (
                <div className="absolute inset-x-4 top-[calc(100%+10px)] rounded-2xl border border-slate-900/[0.06] bg-white/95 p-2.5 shadow-[0_28px_60px_-16px_rgba(15,23,42,0.28)] backdrop-blur-xl animate-drawer-in md:hidden">
                    <nav aria-label="Navigation mobile" className="flex flex-col gap-0.5">
                        {mainLinks.map(({ to, label, icon: Icon }) => (
                            <NavLink
                                key={to}
                                to={to}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-3.5 py-3 text-[14.5px] font-medium transition-colors duration-200 ${
                                        isActive
                                            ? "bg-slate-900/[0.04] text-slate-900"
                                            : "text-slate-600 hover:bg-slate-900/[0.03] hover:text-slate-900"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        <Icon className={`h-[18px] w-[18px] transition-colors ${isActive ? "text-brand-600" : "text-slate-400"}`} />
                                        {label}
                                        {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-600" />}
                                    </>
                                )}
                            </NavLink>
                        ))}

                        {role === "ADMIN" && (
                            <>
                                <div className="mx-3 my-2 h-px bg-slate-100" />
                                <p className="px-3.5 pb-1 pt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                                    Administration
                                </p>
                                <NavLink
                                    to="/users"
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 rounded-xl px-3.5 py-3 text-[14.5px] font-medium transition-colors duration-200 ${
                                            isActive
                                                ? "bg-slate-900/[0.04] text-slate-900"
                                                : "text-slate-600 hover:bg-slate-900/[0.03] hover:text-slate-900"
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <Users className={`h-[18px] w-[18px] transition-colors ${isActive ? "text-brand-600" : "text-slate-400"}`} />
                                            Utilisateurs
                                            {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-600" />}
                                        </>
                                    )}
                                </NavLink>
                                <a
                                    href="http://localhost:8080/swagger-ui/index.html"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-[14.5px] font-medium text-slate-600 transition-colors duration-200 hover:bg-slate-900/[0.03] hover:text-slate-900"
                                >
                                    <FileJson className="h-[18px] w-[18px] text-slate-400" />
                                    API Swagger
                                </a>
                            </>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}