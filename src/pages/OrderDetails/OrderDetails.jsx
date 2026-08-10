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
        }

        if (id === "new") {
            navigate("/orders/new");
        }

    }, [id]);

    const loadOrderDetails = () => {

        setLoading(true);

        orderService.getById(id)

            .then((response) => {

                setOrder(response.data);

            })

            .catch((error) => {

                console.log(
                    "Erreur lors du chargement :",
                    error
                );

                setError(
                    "Impossible de charger les détails de la commande."
                );

            })

            .finally(() => {

                setLoading(false);

            });
    };

    const handleStatusChange = (newStatus) => {

        orderService.updateStatus(id, newStatus)

            .then(() => {

                setOrder({
                    ...order,
                    statut: newStatus
                });

            })

            .catch((error) => {

                console.log(
                    "Erreur modification statut :",
                    error
                );

                alert(
                    "Erreur lors de la modification du statut."
                );

            });
    };

    if (loading) {
        return <Loader />;
    }

    if (error) {

        return (
            <>
                <Navbar />

                <div className="layout">

                    <Sidebar />

                    <main className="content">

                        <p style={{ color: "red" }}>
                            {error}
                        </p>

                        <button
                            className="btn-back"
                            onClick={() => navigate("/orders")}
                        >
                            Retour aux commandes
                        </button>

                    </main>

                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <div className="details-header">

                        <h2>
                            Commande #{order.idCommande}
                        </h2>

                        <button
                            className="btn-back"
                            onClick={() => navigate("/orders")}
                        >
                            ← Retour à la liste
                        </button>

                    </div>

                    <div className="card">

                        <h3>Informations Générales</h3>

                        <p>

                            <strong>Statut :</strong>

                            <select
                                value={order.statut}
                                onChange={(e) =>
                                    handleStatusChange(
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

                        </p>

                        <p>

                            <strong>Date :</strong>{" "}

                            {new Date(
                                order.dateCommande
                            ).toLocaleDateString()}

                        </p>

                        <p>

                            <strong>Client :</strong>{" "}

                            {order.clientNom}

                        </p>

                    </div>

                    <div className="card">

                        <h3>Produits Commandés</h3>

                        <table className="details-table">

                            <thead>

                                <tr>

                                    <th>Produit</th>
                                    <th>ID Produit</th>
                                    <th>Quantité</th>

                                </tr>

                            </thead>

                            <tbody>

                                {order.ligneCommanden &&
                                order.ligneCommanden.length > 0 ? (

                                    order.ligneCommanden.map((ligne) => (

                                        <tr
                                            key={
                                                ligne.idLigneCommande
                                            }
                                        >

                                            <td>
                                                {ligne.produitNom}
                                            </td>

                                            <td>
                                                {ligne.produitIdProduit}
                                            </td>

                                            <td>
                                                {ligne.quantity}
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td colSpan="3">
                                            Aucun produit dans cette commande.
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </main>

            </div>
        </>
    );
}