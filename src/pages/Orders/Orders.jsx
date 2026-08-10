import "./Orders.css";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Loader from "../../components/Loader/Loader";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";

import orderService from "../../services/orderService";

export default function Orders() {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState(0);
    const [size] = useState(5);
    const [totalPages, setTotalPages] = useState(0);

    const [sortOrder, setSortOrder] = useState("asc");

    const [orderToDelete, setOrderToDelete] = useState(null);

    const role = localStorage.getItem("role");

    useEffect(() => {
        fetchOrders();
    }, [page, size, sortOrder]);

    const fetchOrders = () => {
        setLoading(true);

        orderService.getAll(page, size, sortOrder)
            .then((response) => {
                setOrders(response.data.content || []);
                setTotalPages(response.data.totalPages || 0);
            })
            .catch((error) => {
                console.error(
                    "Erreur lors du chargement des commandes:",
                    error
                );
            })
            .finally(() => {
                setLoading(false);
            });
    };

    const getOrderId = (order) => {
        return order.idCommande || order.id;
    };

    const getClientName = (order) => {
        if (order.clientNom) {
            return order.clientNom;
        }

        if (order.client) {
            return `${order.client.nom || ""} ${order.client.prenom || ""}`.trim();
        }

        return "N/A";
    };

    const handleStatusChange = (order, newStatus) => {
        const targetId = getOrderId(order);

        if (!targetId) return;

        orderService.updateStatus(targetId, newStatus)
            .then(() => {
                setOrders((prevOrders) =>
                    prevOrders.map((o) =>
                        getOrderId(o) === targetId
                            ? {
                                ...o,
                                statut: newStatus
                            }
                            : o
                    )
                );
            })
            .catch((error) => {
                console.error(
                    "Erreur de mise à jour du statut:",
                    error
                );

                alert("Impossible de modifier le statut.");
            });
    };

    const handleDelete = (order) => {
        const targetId = getOrderId(order);

        if (!targetId) return;

        setOrderToDelete({
            order,
            id: targetId
        });
    };

    const confirmDelete = () => {
        if (!orderToDelete) return;

        orderService.remove(orderToDelete.id)
            .then(() => {
                fetchOrders();
            })
            .catch((error) => {
                console.error(
                    "Erreur lors de la suppression:",
                    error
                );

                alert("Impossible de supprimer la commande.");
            })
            .finally(() => {
                setOrderToDelete(null);
            });
    };

    const cancelDelete = () => {
        setOrderToDelete(null);
    };

    const handleSortChange = (e) => {
        setSortOrder(e.target.value);
        setPage(0);
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <>
            <Navbar />

            <div className="layout">
                <Sidebar />

                <main className="content">

                    <div className="top">

                        <h2>
                            Gestion des Commandes
                        </h2>

                        <div className="order-actions">

                            <select
                                className="sort-select"
                                value={sortOrder}
                                onChange={handleSortChange}
                            >
                                <option value="asc">
                                    Date : plus ancienne
                                </option>

                                <option value="desc">
                                    Date : plus récente
                                </option>
                            </select>

                            {role === "ADMIN" && (
                                <button
                                    onClick={() =>
                                        navigate("/orders/new")
                                    }
                                >
                                    + Nouvelle Commande
                                </button>
                            )}

                        </div>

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

                                {orders.length === 0 ? (

                                    <tr>
                                        <td
                                            colSpan="5"
                                            style={{
                                                textAlign: "center"
                                            }}
                                        >
                                            Aucune commande trouvée
                                        </td>
                                    </tr>

                                ) : (

                                    orders.map((order, index) => {

                                        const orderId =
                                            getOrderId(order);

                                        return (
                                            <tr
                                                key={
                                                    orderId || index
                                                }
                                            >

                                                <td>
                                                    #{orderId}
                                                </td>

                                                <td>
                                                    {getClientName(order)}
                                                </td>

                                                <td>

                                                    <select
                                                        className="status-select"
                                                        value={
                                                            order.statut ||
                                                            "EN_ATTENTE"
                                                        }
                                                        onChange={(e) =>
                                                            handleStatusChange(
                                                                order,
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        <option value="EN_ATTENTE">
                                                            EN_ATTENTE
                                                        </option>

                                                        <option value="EXPEDIEE">
                                                            EXPEDIEE
                                                        </option>

                                                        <option value="LIVREE">
                                                            LIVREE
                                                        </option>

                                                        <option value="ANNULEE">
                                                            ANNULEE
                                                        </option>
                                                    </select>

                                                </td>

                                                <td>
                                                    {order.dateCommande
                                                        ? new Date(
                                                            order.dateCommande
                                                        ).toLocaleDateString()
                                                        : "N/A"}
                                                </td>

                                                <td className="actions-cell">

                                                    <button
                                                        className="btn-action btn-view"
                                                        onClick={() =>
                                                            navigate(
                                                                `/orders/${orderId}`
                                                            )
                                                        }
                                                    >
                                                        Voir
                                                    </button>

                                                    {role === "ADMIN" && (
                                                        <button
                                                            className="btn-action btn-delete"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    order
                                                                )
                                                            }
                                                        >
                                                            Supprimer
                                                        </button>
                                                    )}

                                                </td>

                                            </tr>
                                        );
                                    })
                                )}

                            </tbody>

                        </table>

                    </div>

                    {totalPages > 0 && (
                        <div className="pagination">

                            <button
                                disabled={page === 0}
                                onClick={() =>
                                    setPage(page - 1)
                                }
                            >
                                Précédent
                            </button>

                            <span>
                                Page {page + 1} / {totalPages}
                            </span>

                            <button
                                disabled={
                                    page >= totalPages - 1
                                }
                                onClick={() =>
                                    setPage(page + 1)
                                }
                            >
                                Suivant
                            </button>

                        </div>
                    )}

                </main>
            </div>

            {orderToDelete && (
                <ConfirmDialog
                    message={`Voulez-vous vraiment supprimer la commande #${orderToDelete.id} ?`}
                    onConfirm={confirmDelete}
                    onCancel={cancelDelete}
                />
            )}

        </>
    );
}
