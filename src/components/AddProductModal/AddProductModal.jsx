import { useState } from "react";
import "./AddProductModal.css";

export default function AddProductModal({
    order,
    products,
    onSubmit,
    onClose
}) {

    const [productId, setProductId] = useState("");
    const [quantite, setQuantite] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (productId === "" || quantite <= 0) {
            return;
        }

        onSubmit({
            produitId: Number(productId),
            quantite: Number(quantite)
        });
    };

    return (
        <div className="modal-overlay">

            <div className="modal-content">

                <h3>
                    Ajouter un produit à la commande #
                    {order?.id || order?.idCommande}
                </h3>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Produit :</label>

                        <select
                            value={productId}
                            onChange={(e) =>
                                setProductId(e.target.value)
                            }
                            required
                        >

                            <option value="">
                                -- Sélectionner un produit --
                            </option>

                            {products.map((p) => (

                                <option
                                    key={p.id || p.idProduit}
                                    value={p.id || p.idProduit}
                                >
                                    {p.nom || p.libelle} (
                                    {p.prix || p.price} DH)
                                </option>

                            ))}

                        </select>

                    </div>


                    <div className="form-group">

                        <label>Quantité :</label>

                        <input
                            type="number"
                            min="1"
                            value={quantite}
                            onChange={(e) =>
                                setQuantite(e.target.value)
                            }
                            required
                        />

                    </div>


                    <div className="modal-actions">

                        <button
                            type="button"
                            onClick={onClose}
                            className="btn-cancel"
                        >
                            Annuler
                        </button>

                        <button
                            type="submit"
                            className="btn-submit"
                        >
                            Ajouter
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}