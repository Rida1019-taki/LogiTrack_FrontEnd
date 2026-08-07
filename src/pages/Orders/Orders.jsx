import "./Orders.css";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Loader from "../../components/Loader/Loader";

import orderService from "../../services/orderService";

export default function Orders() {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await orderService.getAll();
            setOrders(response.data.content || response.data || []);
        } catch (error) {
            console.error("Erreur lors du chargement des commandes:", error);
        } finally {
            setLoading(false);
        }
    };

    const getOrderId = (order) => order.idCommande || order.id;

    const getClientName = (order) => {
        if (order.clientNom) return order.clientNom;
        if (order.client) {
            return `${order.client.nom || ''} ${order.client.prenom || ''}`.trim();
        }
        return "N/A";
    };

    const handleStatusChange = async (order, newStatus) => {
        const targetId = getOrderId(order);
        if (!targetId) return;

        try {
            await orderService.updateStatus(targetId, newStatus);
            setOrders((prevOrders) =>
                prevOrders.map((o) =>
                    getOrderId(o) === targetId ? { ...o, statut: newStatus } : o
                )
            );
        } catch (error) {
            console.error("Erreur de mise à jour du statut:", error);
            alert("Impossible de modifier le statut.");
        }
    };

    const handleDelete = async (order) => {
        const targetId = getOrderId(order);
        if (!targetId) return;

        if (window.confirm("Voulez-vous vraiment supprimer cette commande ?")) {
            try {
                await orderService.remove(targetId);
                fetchOrders();
            } catch (error) {
                console.error("Erreur lors de la suppression:", error);
            }
        }
    };

    if (loading) return <Loader />;

    return (
        <>
            <Navbar />
            <div className="layout">
                <Sidebar />
                <main className="content">
                    <div className="top">
                        <h2>Gestion des Commandes</h2>
                        <button onClick={() => navigate("/orders/new")}>
                            + Nouvelle Commande
                        </button>
                    </div>

                    <div className="table-container">
                        <table className="orders-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Client</th>
                                    <th>Statut</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order, index) => {
                                    const orderId = getOrderId(order);
                                    return (
                                        <tr key={orderId || index}>
                                            <td>#{orderId}</td>
                                            
                                            <td>{getClientName(order)}</td>

                                            <td>
                                                <select
                                                    className="status-select"
                                                    value={order.statut || "EN_ATTENTE"}
                                                    onChange={(e) =>
                                                        handleStatusChange(order, e.target.value)
                                                    }
                                                >
                                                    <option value="EN_ATTENTE">EN_ATTENTE</option>
                                                    <option value="EXPEDIEE">EXPEDIEE</option>
                                                    <option value="LIVREE">LIVREE</option>
                                                    <option value="ANNULEE">ANNULEE</option>
                                                </select>
                                            </td>
                                            <td>
                                                {order.dateCommande
                                                    ? new Date(order.dateCommande).toLocaleDateString()
                                                    : "N/A"}
                                            </td>
                                            <td className="actions-cell">
                                                <button
                                                    className="btn-action btn-view"
                                                    onClick={() => navigate(`/orders/${orderId}`)}
                                                >
                                                    Voir
                                                </button>
                                                <button
                                                    className="btn-action btn-delete"
                                                    onClick={() => handleDelete(order)}
                                                >
                                                    Supprimer
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </main>
            </div>
        </>
    );
}