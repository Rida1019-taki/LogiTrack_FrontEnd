import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
    Loader2,
    Save,
    CheckCircle2,
    AlertCircle,
    X,
    Mail,
    Shield,
    Lock,
    KeyRound,
    LogIn,
    Eye,
    EyeOff,
} from "lucide-react";

import Navbar from "../../components/Navbar/Navbar";
import userService from "../../services/userService";

const ROLE_LABELS = {
    ADMIN: "Administrateur",
    MANAGER: "Manager",
    AGENT: "Agent",
};

const ROLE_BADGE = {
    ADMIN: "bg-brand-50 text-brand-700 ring-brand-600/20",
    MANAGER: "bg-blue-50 text-blue-700 ring-blue-600/20",
    AGENT: "bg-slate-100 text-slate-700 ring-slate-500/20",
};

const profileSchema = yup.object({
    prenom: yup.string().trim().required("Le prénom est obligatoire"),
    nom: yup.string().trim().required("Le nom est obligatoire"),
    email: yup.string().trim().email("Adresse email invalide").required("L'email est obligatoire"),
});

const passwordSchema = yup.object({
    password: yup.string().min(8, "Le mot de passe doit contenir au moins 8 caractères").required("Le nouveau mot de passe est obligatoire"),
    confirm: yup
        .string()
        .oneOf([yup.ref("password")], "Les mots de passe ne correspondent pas")
        .required("Confirmez le mot de passe"),
});

const inputClass =
    "w-full rounded-[10px] border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-300 transition " +
    "focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-600/10";

const labelClass = "mb-1.5 block text-[13px] font-semibold text-ink";

function getInitialUser() {
    return {
        id: localStorage.getItem("userId") || "",
        nom: localStorage.getItem("nom") || "",
        prenom: localStorage.getItem("prenom") || "",
        email: localStorage.getItem("email") || "",
        role: localStorage.getItem("role") || "",
    };
}

export default function Profile() {
    const [user, setUser] = useState(getInitialUser);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [successMsg, setSuccessMsg] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);

    const [passwordOpen, setPasswordOpen] = useState(false);
    const [savingPassword, setSavingPassword] = useState(false);
    const [passwordSuccess, setPasswordSuccess] = useState(null);
    const [passwordError, setPasswordError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const flashTimer = useRef(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isDirty },
    } = useForm({
        resolver: yupResolver(profileSchema),
        mode: "onTouched",
        defaultValues: {
            prenom: user.prenom,
            nom: user.nom,
            email: user.email,
        },
    });

    const passwordForm = useForm({
        resolver: yupResolver(passwordSchema),
        mode: "onTouched",
        defaultValues: { password: "", confirm: "" },
    });

    useEffect(() => {
        const uid = localStorage.getItem("userId");
        if (!uid) {
            setLoading(false);
            return;
        }

        let active = true;
        userService
            .getById(uid)
            .then((res) => {
                const data = res.data || {};
                const merged = {
                    id: data.id || uid,
                    nom: data.nom || data.username || user.nom,
                    prenom: data.prenom || user.prenom,
                    email: data.email || user.email,
                    role: data.role || user.role,
                };
                if (!active) return;
                setUser(merged);
                if (merged.nom) localStorage.setItem("nom", merged.nom);
                if (merged.prenom) localStorage.setItem("prenom", merged.prenom);
                if (merged.email) localStorage.setItem("email", merged.email);
                if (merged.role) localStorage.setItem("role", merged.role);
                reset({
                    prenom: merged.prenom,
                    nom: merged.nom,
                    email: merged.email,
                });
            })
            .catch(() => {
                // Repli sur les données locales si le backend est indisponible
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        return () => {
            if (flashTimer.current) clearTimeout(flashTimer.current);
        };
    }, []);

    useEffect(() => {
        if (!passwordOpen) return;

        const onKey = (e) => {
            if (e.key === "Escape") setPasswordOpen(false);
        };
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [passwordOpen]);

    const flash = (setter, msg, clearAfter = 3500) => {
        setter(msg);
        if (flashTimer.current) clearTimeout(flashTimer.current);
        flashTimer.current = setTimeout(() => setter(null), clearAfter);
    };

    const onSubmitProfile = (values) => {
        if (!user.id) return;
        setSaving(true);
        setSuccessMsg(null);
        setErrorMsg(null);

        const payload = {
            nom: values.nom,
            prenom: values.prenom,
            email: values.email,
            role: user.role,
        };

        userService
            .update(user.id, payload)
            .then((res) => {
                const data = res.data || payload;
                const updated = {
                    ...user,
                    nom: data.nom || payload.nom,
                    prenom: data.prenom || payload.prenom,
                    email: data.email || payload.email,
                };
                setUser(updated);
                localStorage.setItem("nom", updated.nom);
                localStorage.setItem("prenom", updated.prenom);
                localStorage.setItem("email", updated.email);
                reset({ prenom: updated.prenom, nom: updated.nom, email: updated.email });
                flash(setSuccessMsg, "Vos informations ont été mises à jour avec succès.");
            })
            .catch(() => {
                flash(setErrorMsg, "Impossible de mettre à jour votre profil. Veuillez réessayer.", 5000);
            })
            .finally(() => setSaving(false));
    };

    const onSubmitPassword = (values) => {
        if (!user.id) return;
        setSavingPassword(true);
        setPasswordError(null);
        setPasswordSuccess(null);

        const payload = {
            nom: user.nom,
            prenom: user.prenom,
            email: user.email,
            role: user.role,
            password: values.password,
        };

        userService
            .update(user.id, payload)
            .then(() => {
                passwordForm.reset({ password: "", confirm: "" });
                setPasswordSuccess("Votre mot de passe a été modifié avec succès.");
                setTimeout(() => {
                    setPasswordOpen(false);
                    setPasswordSuccess(null);
                }, 1200);
            })
            .catch(() => {
                setPasswordError("Impossible de modifier le mot de passe. Vérifiez vos informations et réessayez.");
            })
            .finally(() => setSavingPassword(false));
    };

    const initials = `${user.prenom.charAt(0)}${user.nom.charAt(0)}`.toUpperCase() || "U";
    const roleKey = user.role || "";
    const roleLabel = ROLE_LABELS[roleKey] || roleKey || "—";
    const roleBadgeClass = ROLE_BADGE[roleKey] || ROLE_BADGE.AGENT;

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-canvas">
                <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
                    <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Mon Profil</h1>
                            <p className="mt-1.5 text-sm text-ink-muted">
                                Gérez votre compte et vos informations personnelles.
                            </p>
                        </div>
                        {loading && (
                            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-ink-muted">
                                <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-700" />
                                Synchronisation…
                            </span>
                        )}
                    </header>

                    <section className="mb-6 rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(23,32,51,0.04)] sm:p-8">
                        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-xl font-bold text-white shadow-md ring-1 ring-brand-900/10 sm:h-20 sm:w-20 sm:text-2xl">
                                {initials}
                            </div>
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                                        {user.prenom} {user.nom}
                                    </h2>
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                        Active
                                    </span>
                                </div>
                                <div className="mt-2.5 flex items-center gap-2">
                                    <span
                                        className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${roleBadgeClass}`}
                                    >
                                        {roleLabel}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="grid gap-6 lg:grid-cols-2">
                        <section className="rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(23,32,51,0.04)] sm:p-7">
                            <h3 className="text-base font-semibold text-ink">Informations personnelles</h3>
                            <p className="mt-1 text-sm text-ink-muted">
                                Mettez à jour vos coordonnées. Elles seront visibles sur l'ensemble de votre compte.
                            </p>

                            {successMsg && (
                                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-600/20 bg-[var(--lt-success-soft)] px-4 py-3 text-sm font-medium text-[var(--lt-success)]">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                                    <span className="flex-1">{successMsg}</span>
                                    <button
                                        type="button"
                                        onClick={() => setSuccessMsg(null)}
                                        className="text-[var(--lt-success)]/60 transition hover:text-[var(--lt-success)]"
                                        aria-label="Fermer"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            )}

                            {errorMsg && (
                                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-600/20 bg-[var(--lt-danger-soft)] px-4 py-3 text-sm font-medium text-[var(--lt-danger)]">
                                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                                    <span className="flex-1">{errorMsg}</span>
                                    <button
                                        type="button"
                                        onClick={() => setErrorMsg(null)}
                                        className="text-[var(--lt-danger)]/60 transition hover:text-[var(--lt-danger)]"
                                        aria-label="Fermer"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            )}

                            <form onSubmit={handleSubmit(onSubmitProfile)} className="mt-6 space-y-5" noValidate>
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="profile-prenom" className={labelClass}>
                                            Prénom
                                        </label>
                                        <input
                                            id="profile-prenom"
                                            type="text"
                                            placeholder="Votre prénom"
                                            className={inputClass}
                                            {...register("prenom")}
                                        />
                                        {errors.prenom && (
                                            <p className="mt-1.5 text-xs font-medium text-[var(--lt-danger)]">{errors.prenom.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="profile-nom" className={labelClass}>
                                            Nom
                                        </label>
                                        <input
                                            id="profile-nom"
                                            type="text"
                                            placeholder="Votre nom"
                                            className={inputClass}
                                            {...register("nom")}
                                        />
                                        {errors.nom && (
                                            <p className="mt-1.5 text-xs font-medium text-[var(--lt-danger)]">{errors.nom.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="profile-email" className={labelClass}>
                                        Adresse email
                                    </label>
                                    <input
                                        id="profile-email"
                                        type="email"
                                        placeholder="vous@exemple.com"
                                        className={inputClass}
                                        {...register("email")}
                                    />
                                    {errors.email && (
                                        <p className="mt-1.5 text-xs font-medium text-[var(--lt-danger)]">{errors.email.message}</p>
                                    )}
                                </div>

                                <div className="flex justify-end border-t border-slate-100 pt-5">
                                    <button
                                        type="submit"
                                        disabled={!isDirty || saving || loading}
                                        className="inline-flex items-center gap-2 rounded-[10px] bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-600/20 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {saving ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                Enregistrement…
                                            </>
                                        ) : (
                                            <>
                                                <Save className="h-4 w-4" />
                                                Enregistrer les modifications
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </section>

                        <section className="h-fit rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(23,32,51,0.04)] sm:p-7">
                            <h3 className="text-base font-semibold text-ink">Informations du compte</h3>
                            <p className="mt-1 text-sm text-ink-muted">
                                Détails d'authentification et statut de votre compte.
                            </p>

                            <ul className="mt-4 divide-y divide-slate-100">
                                <li className="flex items-center gap-3.5 py-4 first:pt-1">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-slate-100 text-slate-500">
                                        <Mail className="h-4 w-4" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">Email</p>
                                        <p className="mt-0.5 truncate text-sm font-medium text-ink">{user.email || "—"}</p>
                                    </div>
                                </li>

                                <li className="flex items-center gap-3.5 py-4">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-slate-100 text-slate-500">
                                        <Shield className="h-4 w-4" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">Rôle</p>
                                        <p className="mt-0.5 text-sm font-medium text-ink">{roleLabel}</p>
                                    </div>
                                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                                        {roleKey}
                                    </span>
                                </li>

                                <li className="flex items-center gap-3.5 py-4">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-slate-100 text-slate-500">
                                        <CheckCircle2 className="h-4 w-4" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">Statut du compte</p>
                                        <p className="mt-0.5 text-sm font-medium text-ink">Active</p>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                        Connecté
                                    </span>
                                </li>
                            </ul>
                        </section>
                    </div>

                    <section className="mt-6 rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(23,32,51,0.04)] sm:p-7">
                        <h3 className="text-base font-semibold text-ink">Sécurité</h3>
                        <p className="mt-1 text-sm text-ink-muted">
                            Gérez les paramètres de sécurité liés à votre compte.
                        </p>

                        <ul className="mt-4 divide-y divide-slate-100">
                            <li className="flex flex-col gap-4 py-4 first:pt-1 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-center gap-3.5">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-slate-100 text-slate-500">
                                        <KeyRound className="h-4 w-4" />
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold text-ink">Mot de passe</p>
                                        <p className="mt-0.5 text-sm text-ink-muted">
                                            Modifiez régulièrement votre mot de passe pour sécuriser votre compte.
                                        </p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPasswordError(null);
                                        setPasswordSuccess(null);
                                        passwordForm.reset({ password: "", confirm: "" });
                                        setPasswordOpen(true);
                                    }}
                                    className="inline-flex w-fit items-center gap-2 rounded-[10px] border border-line bg-white px-4 py-2 text-[13px] font-semibold text-ink shadow-sm transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-600/20"
                                >
                                    <Lock className="h-4 w-4 text-brand-700" />
                                    Modifier le mot de passe
                                </button>
                            </li>

                            <li className="flex items-center gap-3.5 py-4">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-slate-100 text-slate-500">
                                    <LogIn className="h-4 w-4" />
                                </span>
                                <div>
                                    <p className="text-sm font-semibold text-ink">Méthode de connexion</p>
                                    <p className="mt-0.5 text-sm text-ink-muted">Email + mot de passe</p>
                                </div>
                            </li>
                        </ul>
                    </section>
                </div>
            </main>

            {passwordOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-[#0b1c2e]/40 backdrop-blur-[2px]"
                        onClick={() => setPasswordOpen(false)}
                        aria-hidden="true"
                    />

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Modifier le mot de passe"
                        className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-[0_24px_60px_-12px_rgba(11,28,46,0.35)] animate-dropdown-in sm:p-7"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                                    <KeyRound className="h-5 w-5" />
                                </span>
                                <div>
                                    <h3 className="text-base font-semibold text-ink">Modifier le mot de passe</h3>
                                    <p className="text-sm text-ink-muted">Choisissez un nouveau mot de passe sécurisé.</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setPasswordOpen(false)}
                                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                                aria-label="Fermer"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        {passwordSuccess && (
                            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-600/20 bg-[var(--lt-success-soft)] px-4 py-3 text-sm font-medium text-[var(--lt-success)]">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                                <span className="flex-1">{passwordSuccess}</span>
                            </div>
                        )}

                        {passwordError && (
                            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-600/20 bg-[var(--lt-danger-soft)] px-4 py-3 text-sm font-medium text-[var(--lt-danger)]">
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                                <span className="flex-1">{passwordError}</span>
                            </div>
                        )}

                        <form onSubmit={passwordForm.handleSubmit(onSubmitPassword)} className="mt-6 space-y-5" noValidate>
                            <div>
                                <label htmlFor="profile-password" className={labelClass}>
                                    Nouveau mot de passe
                                </label>
                                <div className="relative">
                                    <input
                                        id="profile-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••"
                                        className={`${inputClass} pr-11`}
                                        autoComplete="new-password"
                                        {...passwordForm.register("password")}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition hover:text-slate-600"
                                        aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                                {passwordForm.formState.errors.password && (
                                    <p className="mt-1.5 text-xs font-medium text-[var(--lt-danger)]">
                                        {passwordForm.formState.errors.password.message}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="profile-password-confirm" className={labelClass}>
                                    Confirmer le mot de passe
                                </label>
                                <div className="relative">
                                    <input
                                        id="profile-password-confirm"
                                        type={showConfirm ? "text" : "password"}
                                        placeholder="••••••••"
                                        className={`${inputClass} pr-11`}
                                        autoComplete="new-password"
                                        {...passwordForm.register("confirm")}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirm((v) => !v)}
                                        className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition hover:text-slate-600"
                                        aria-label={showConfirm ? "Masquer la confirmation" : "Afficher la confirmation"}
                                    >
                                        {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                                {passwordForm.formState.errors.confirm && (
                                    <p className="mt-1.5 text-xs font-medium text-[var(--lt-danger)]">
                                        {passwordForm.formState.errors.confirm.message}
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                                <button
                                    type="button"
                                    onClick={() => setPasswordOpen(false)}
                                    disabled={savingPassword}
                                    className="inline-flex items-center gap-2 rounded-[10px] border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    Annuler
                                </button>

                                {(() => {
                                    const pwValues = passwordForm.watch();
                                    const canSubmit = pwValues.password.trim() !== "" && pwValues.confirm.trim() !== "";
                                    return (
                                        <button
                                            type="submit"
                                            disabled={!canSubmit || savingPassword || passwordSuccess}
                                            className="inline-flex items-center gap-2 rounded-[10px] bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-600/20 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {savingPassword ? (
                                                <>
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                    Enregistrement…
                                                </>
                                            ) : (
                                                <>
                                                    <CheckCircle2 className="h-4 w-4" />
                                                    Confirmer
                                                </>
                                            )}
                                        </button>
                                    );
                                })()}
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}