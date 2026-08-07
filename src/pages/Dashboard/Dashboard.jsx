import "./Dashboard.css";
import { useEffect, useState } from "react";

import dashboardService from "../../services/dashboardService";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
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
    const userRole = localStorage.getItem("role") || "ROLE_USER";

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const data = await dashboardService.getDashboard();
            setDashboard(data || {});
        } catch (error) {
            console.error("Erreur chargement du dashboard :", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    return (
        <>
            <Navbar />

            <div className="dashboard-layout">
                <Sidebar />

                <div className="dashboard-content">
                    <div className="dashboard-header">
                        <h1>Tableau de bord</h1>
                        <span className="role-badge">{userRole.replace("ROLE_", "")}</span>
                    </div>


                    <div className="dashboard-cards">

                        {(userRole?.includes("ADMIN") || userRole?.includes("MANAGER")) && (
                            <DashboardCard title="Clients" value={dashboard.clients ?? 0} />
                        )}

                        <DashboardCard title="Produits" value={dashboard.products ?? 0} />
                        <DashboardCard title="Commandes Total" value={dashboard.orders ?? 0} />
                        <DashboardCard title="En attente" value={dashboard.pending ?? 0} className="pending" />
                        <DashboardCard title="Expédiées" value={dashboard.shipped ?? 0} className="shipped" />
                        <DashboardCard title="Livrées" value={dashboard.delivered ?? 0} className="delivered" />

                    </div>

                    <div className="dashboard-grid">
                        <div className="dashboard-section">
                            <h2>Produit le plus vendu</h2>
                            {dashboard.topProduct ? (
                                <div className="top-product-card">
                                    <p><strong>Nom :</strong> {dashboard.topProduct.nom}</p>
                                    <p><strong>Catégorie :</strong> {dashboard.topProduct.categorie || "N/A"}</p>
                                    <p><strong>Prix :</strong> {dashboard.topProduct.prix} DH</p>
                                    <p><strong>Stock restant :</strong> {dashboard.topProduct.quantity ?? dashboard.topProduct.quantiteStock}</p>
                                </div>
                            ) : (
                                <p className="no-data">Aucun produit à afficher.</p>
                            )}
                        </div>

                        <div className="dashboard-section">
                            <h2>Produits en rupture / Stock faible</h2>
                            {dashboard.lowStock && dashboard.lowStock.length > 0 ? (
                                <table className="dashboard-table">
                                    <thead>
                                        <tr>
                                            <th>Produit</th>
                                            <th>Stock</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dashboard.lowStock.map((product, idx) => (
                                            <tr key={product.idProduit || product.id || idx}>
                                                <td>{product.nom}</td>
                                                <td>
                                                    <span className="badge-stock-danger">
                                                        {product.quantity ?? product.quantiteStock ?? 0}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <p className="no-data">Aucun produit en rupture de stock.</p>
                            )}
                        </div>
                    </div>

                    {/* Dernières commandes */}
                    <div className="dashboard-section full-width">
                        <h2>Dernières commandes récentes</h2>
                        {dashboard.recentOrders && dashboard.recentOrders.length > 0 ? (
                            <table className="dashboard-table">
                                <thead>
                                    <tr>
                                        <th>ID Commande</th>
                                        <th>Client</th>
                                        <th>Statut</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {dashboard.recentOrders.map((order) => (
                                        <tr key={order.idCommande}>
                                            <td>#{order.idCommande}</td>
                                            <td>{order.clientNom || `Client #${order.clientIdClient}`}</td>
                                            <td>
                                                <span className={`status-pill ${order.statut?.toLowerCase()}`}>
                                                    {order.statut}
                                                </span>
                                            </td>
                                            <td>{order.dateCommande}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p className="no-data">Aucune commande récente.</p>
                        )}
                    </div>

                </div>
            </div>
        </>
    );
}