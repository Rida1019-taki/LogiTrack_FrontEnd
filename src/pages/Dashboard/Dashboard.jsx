import "./Dashboard.css";
import { useEffect, useState } from "react";
import dashboardService from "../../services/dashboardService";

import DashboardCard from "../../components/DashboardCard/DashboardCard";
import Loader from "../../components/Loader/Loader";

export default function Dashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await dashboardService.getDashboard();

            setDashboard(data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) return <Loader />;

    return (

        <div className="dashboard">

            <h1>Dashboard</h1>

            <div className="dashboard-cards">

                <DashboardCard
                    title="Clients"
                    value={dashboard.clients}
                />

                <DashboardCard
                    title="Produits"
                    value={dashboard.products}
                />

                <DashboardCard
                    title="Commandes"
                    value={dashboard.orders}
                />

                <DashboardCard
                    title="En attente"
                    value={dashboard.pending}
                />

                <DashboardCard
                    title="Expédiées"
                    value={dashboard.shipped}
                />

                <DashboardCard
                    title="Livrées"
                    value={dashboard.delivered}
                />

            </div>

            <div className="dashboard-section">

                <div className="card">

                    <h2>Produit le plus commandé</h2>

                    {dashboard.topProduct ? (

                        <>
                            <p><strong>{dashboard.topProduct.nom}</strong></p>
                            <p>Catégorie : {dashboard.topProduct.categorie}</p>
                            <p>Prix : {dashboard.topProduct.prix} DH</p>
                            <p>Stock : {dashboard.topProduct.quantity}</p>
                        </>

                    ) : (

                        <p>Aucun produit</p>

                    )}

                </div>

                <div className="card">

                    <h2>Produits Stock Faible</h2>

                    <table>

                        <thead>

                        <tr>

                            <th>Nom</th>
                            <th>Stock</th>

                        </tr>

                        </thead>

                        <tbody>

                        {dashboard.lowStock.map(product => (

                            <tr key={product.id}>

                                <td>{product.nom}</td>

                                <td>{product.quantity}</td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

            </div>

            <div className="recent-orders">

                <h2>Commandes Récentes</h2>

                <table>

                    <thead>

                    <tr>

                        <th>ID</th>
                        <th>Client</th>
                        <th>Date</th>
                        <th>Statut</th>

                    </tr>

                    </thead>

                    <tbody>

                    {dashboard.recentOrders.map(order => (

                        <tr key={order.idCommande}>

                            <td>{order.idCommande}</td>

                            <td>{order.clientNom}</td>

                            <td>{order.dateCommande}</td>

                            <td>{order.statut}</td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}