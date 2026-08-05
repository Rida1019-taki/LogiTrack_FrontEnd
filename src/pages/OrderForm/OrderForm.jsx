import { useState } from "react";
import "./OrderForm.css";
import orderService from "../../services/orderService";

export default function OrderForm({ onClose, onSuccess }) {

    const [clientId, setClientId] = useState("");

    const [produitId, setProduitId] = useState("");

    const [quantity, setQuantity] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        const data = {

            clientId: Number(clientId),

            produits: [

                {

                    produitId: Number(produitId),

                    quantity: Number(quantity)

                }

            ]

        };

        try {

            await orderService.create(data);

            onSuccess();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="modal">

            <div className="modal-content">

                <h2>Nouvelle Commande</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="number"
                        placeholder="ID Client"
                        value={clientId}
                        onChange={(e) => setClientId(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="ID Produit"
                        value={produitId}
                        onChange={(e) => setProduitId(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Quantité"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                    />

                    <div className="buttons">

                        <button type="submit">
                            Enregistrer
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                        >
                            Annuler
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}