import { TrendingUp } from "lucide-react";

export default function DashboardCard({ title, value, className = "" }) {
    // Add subtle colors based on className (pending, shipped, delivered)
    let iconBg = "bg-brand-100 text-brand-700";
    if (className === "pending") iconBg = "bg-amber-100 text-amber-600";
    if (className === "shipped") iconBg = "bg-blue-100 text-blue-600";
    if (className === "delivered") iconBg = "bg-emerald-100 text-emerald-600";

    return (
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-500">{title}</h3>
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${iconBg}`}>
                    <TrendingUp className="h-5 w-5" />
                </div>
            </div>
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">{value}</h1>
            </div>
        </div>
    );
}