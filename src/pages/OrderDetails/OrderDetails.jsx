import "./OrderDetails.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Loader from "../../components/Loader/Loader";

import orderService from "../../services/orderService";

export default function OrderDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id && id !== "undefined" && id !== "new") {
            loadOrderDetails();
        } else if (id === "new") {
            navigate("/orders/new"); 
        }
    }, [id]);

    const loadOrderDetails = async () => {
        try {
            setLoading(true);
            const response = await orderService.getById(id);
            setOrder(response.data);
        } catch (err) {
            console.error("Détails de l'erreur API :", err.response || err);
            setError(`Impossible de charger les détails (Status: ${err.response?.status || 'Réseau'})`);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (newStatus) => {
        try {
            await orderService.updateStatus(id, newStatus);
            setOrder((prevOrder) => ({
                ...prevOrder,
                statut: newStatus
            }));
        } catch (err) {
            console.error("Erreur lors de la mise à jour du statut:", err);
            alert("Erreur lors de la modification du statut.");
        }
    };

    const getClientName = () => {
        if (!order) return "N/A";
        if (order.clientNom) return order.clientNom;
        if (order.client) {
            return `${order.client.nom || ''} ${order.client.prenom || ''}`.trim();
        }
        return "N/A";
    };

    const getClientEmail = () => {
        if (!order) return "N/A";
        return order.clientEmail || order.client?.email || "N/A";
    };

    const getOrderLines = () => {
        if (!order) return [];
        return order.lignesCommande || order.lignes || order.items || [];
    };

    if (loading) return <Loader />;

    if (error) {
        return (
            <>
                <Navbar />
                <div className="layout">
                    <Sidebar />
                    <main className="content">
                        <p style={{ color: "red" }}>{error}</p>
                        <button className="btn-back" onClick={() => navigate("/orders")}>
                            Retour aux commandes
                        </button>
                    </main>
                </div>
            </>
        );
    }

    const orderLines = getOrderLines();

    return (
        <>
            <Navbar />
            <div className="layout">
                <Sidebar />
                <main className="content">
                    <div className="details-header">
                        <h2>Commande #{order?.idCommande || order?.id}</h2>
                        <button className="btn-back" onClick={() => navigate("/orders")}>
                            ← Retour à la liste
                        </button>
                    </div>

                    <div className="card">
                        <h3>Informations Générales</h3>
                        <p style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <strong>Statut :</strong> 
                            <select 
                                value={order?.statut || "EN_ATTENTE"} 
                                onChange={(e) => handleStatusChange(e.target.value)}
                                style={{ padding: "4px 8px", borderRadius: "4px" }}
                            >
                                <option value="EN_ATTENTE">EN_ATTENTE</option>
                                <option value="EXPEDIEE">EXPEDIEE</option>
                                <option value="LIVREE">LIVREE</option>
                                <option value="ANNULEE">ANNULEE</option>
                            </select>
                        </p>
                        <p>
                            <strong>Date :</strong>{" "}
                            {order?.dateCommande 
                                ? new Date(order.dateCommande).toLocaleDateString() 
                                : "N/A"}
                        </p>
                        <p><strong>Client :</strong> {getClientName()}</p>
                        <p><strong>Email Client :</strong> {getClientEmail()}</p>
                    </div>

                    <div className="card">
                        <h3>Produits Commandés</h3>
                        <table className="details-table">
                            <thead>
                                <tr>
                                    <th>Produit</th>
                                    <th>Prix Unitaire</th>
                                    <th>Quantité</th>
                                    <th>Sous-total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orderLines.length > 0 ? (
                                    orderLines.map((ligne, index) => {
                                        const productName = ligne.produitNom || ligne.produit?.nom || ligne.produit?.libelle || "Produit Inconnu";
                                        const unitPrice = ligne.prixUnitaire || ligne.prix || ligne.produit?.prix || 0;
                                        const quantity = ligne.quantite || 0;
                                        const subTotal = (unitPrice * quantity).toFixed(2);

                                        return (
                                            <tr key={index}>
                                                <td>{productName}</td>
                                                <td>{unitPrice} DH</td>
                                                <td>{quantity}</td>
                                                <td>{subTotal} DH</td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: "center" }}>
                                            Aucun produit dans cette commande.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        <div className="total-section">
                            Total : <span className="total-amount">{order?.montantTotal ? `${order.montantTotal} DH` : "0.00 DH"}</span>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}