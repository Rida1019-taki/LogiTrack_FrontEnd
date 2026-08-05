import "./OrderDetails.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import orderService from "../../services/orderService";

export default function OrderDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [order, setOrder] = useState(null);

    useEffect(() => {

        loadOrder();

    }, []);

    const loadOrder = async () => {

        try {

            const response = await orderService.getById(id);

            setOrder(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    if (!order) {

        return <h2>Chargement...</h2>;

    }

    return (

        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="details">

                    <div className="card">

                        <h2>Détails de la Commande</h2>

                        <p><strong>ID :</strong> {order.idCommande}</p>

                        <p><strong>Client :</strong> {order.clientNom}</p>

                        <p><strong>Date :</strong> {order.dateCommande}</p>

                        <p><strong>Statut :</strong> {order.statut}</p>

                        <h3>Produits</h3>

                        <table>

                            <thead>

                            <tr>

                                <th>Produit</th>

                                <th>Quantité</th>

                            </tr>

                            </thead>

                            <tbody>

                            {order.ligneCommanden.map((ligne) => (

                                <tr key={ligne.idLigneCommande}>

                                    <td>{ligne.produitNom}</td>

                                    <td>{ligne.quantity}</td>

                                </tr>

                            ))}

                            </tbody>

                        </table>

                        <button
                            onClick={() => navigate("/orders")}
                        >
                            Retour
                        </button>

                    </div>

                </main>

            </div>

        </>

    );

}