import "./Dashboard.css";
import { useEffect, useState } from "react";

import dashboardService from "../../services/dashboardService";

import Navbar from "../../components/Navbar/Navbar";

import DashboardCard from "../../components/DashboardCard/DashboardCard";
import Loader from "../../components/Loader/Loader";

export default function Dashboard() {

    const [dashboard, setDashboard] = useState({
        clients: 0,
        products: 0,
        orders: 0,
        pending: 0,
        shipped: 0,
        delivered: 0,
        lowStock: [],
        recentOrders: [],
        topProduct: null
    });

    const [loading, setLoading] = useState(true);

    const userRole = localStorage.getItem("role");

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = () => {
        dashboardService.getDashboard()
            .then((data) => {
                setDashboard(data);
            })
            .catch((error) => {
                console.log("Erreur :", error);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    if (loading) {
        return <Loader />;
    }


    return (
        <div className="min-h-screen bg-canvas">
            <Navbar />
            
            <div className="flex">
                <main className="flex-1 p-8 w-full max-w-full">
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
                            <p className="text-sm text-slate-500 mt-1">Aperçu général de votre activité</p>
                        </div>
                        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-600/20">
                            Rôle: {userRole}
                        </span>
                    </div>

                    <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
                        <DashboardCard title="Produits" value={dashboard.products} />
                        <DashboardCard title="Commandes Total" value={dashboard.orders} />
                        <DashboardCard title="En attente" value={dashboard.pending} className="pending" />
                        <DashboardCard title="Expédiées" value={dashboard.shipped} className="shipped" />
                        <DashboardCard title="Livrées" value={dashboard.delivered} className="delivered" />
                    </div>

                    <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {/* Top Product Card */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-semibold text-slate-900">Produit le plus vendu</h2>
                            {dashboard.topProduct ? (
                                <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-brand-100 text-brand-700 font-bold text-xl">
                                        {dashboard.topProduct.nom.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <h3 className="font-semibold text-slate-900">{dashboard.topProduct.nom}</h3>
                                        <p className="text-sm text-slate-500">{dashboard.topProduct.categorie}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-lg font-bold text-brand-700">{dashboard.topProduct.prix} DH</p>
                                        <p className="text-xs font-medium text-slate-500">Stock: {dashboard.topProduct.quantity}</p>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-sm text-slate-500 italic">Aucun produit à afficher.</p>
                            )}
                        </div>

                        {/* Low Stock Table */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-semibold text-slate-900">Produits en rupture / Stock faible</h2>
                            {dashboard.lowStock.length > 0 ? (
                                <div className="overflow-hidden rounded-xl border border-slate-100">
                                    <table className="min-w-full divide-y divide-slate-100">
                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Produit</th>
                                                <th className="px-4 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Stock</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 bg-white">
                                            {dashboard.lowStock.map((product) => (
                                                <tr key={product.id} className="hover:bg-slate-50">
                                                    <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-slate-900">{product.nom}</td>
                                                    <td className="whitespace-nowrap px-4 py-3 text-right">
                                                        <span className="inline-flex items-center rounded-md bg-rose-50 px-2 py-1 text-xs font-medium text-rose-700 ring-1 ring-inset ring-rose-600/20">
                                                            {product.quantity} restants
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="text-sm text-slate-500 italic">Aucun produit en rupture de stock.</p>
                            )}
                        </div>
                    </div>

                    {/* Recent Orders Table */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Commandes récentes</h2>
                        {dashboard.recentOrders.length > 0 ? (
                            <div className="overflow-x-auto rounded-xl border border-slate-100">
                                <table className="min-w-full divide-y divide-slate-100">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">ID Commande</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Client</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Statut</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 bg-white">
                                        {dashboard.recentOrders.map((order) => (
                                            <tr key={order.idCommande} className="hover:bg-slate-50 transition-colors">
                                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">#{order.idCommande}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{order.clientNom}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm">
                                                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset
                                                        ${order.statut === 'LIVREE' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' : 
                                                          order.statut === 'EXPEDIEE' ? 'bg-blue-50 text-blue-700 ring-blue-600/20' : 
                                                          'bg-amber-50 text-amber-700 ring-amber-600/20'}
                                                    `}>
                                                        {order.statut}
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">{order.dateCommande}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-sm text-slate-500 italic">Aucune commande récente.</p>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
