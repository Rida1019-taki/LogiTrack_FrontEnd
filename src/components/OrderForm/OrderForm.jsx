import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./OrderForm.css";
import clientService from "../../services/clientService"; 
import productService from "../../services/productService"; 
import orderService from "../../services/orderService";

export default function OrderForm() {
    const navigate = useNavigate();

    const [clients, setClients] = useState([]);
    const [products, setProducts] = useState([]);

    const [selectedClient, setSelectedClient] = useState("");
    const [selectedProduct, setSelectedProduct] = useState("");
    const [quantite, setQuantite] = useState(1);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [resClients, resProducts] = await Promise.all([
                clientService.getAll(),
                productService.getAll()
            ]);

            // 👈 التعامل مع حالة Pageable من Spring Boot (content) أو Array
            const clientsData = resClients.data.content || resClients.data || [];
            const productsData = resProducts.data.content || resProducts.data || [];

            setClients(clientsData);
            setProducts(productsData);
        } catch (error) {
            console.error("Erreur chargement clients/produits:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!selectedClient || !selectedProduct) {
            alert("Veuillez sélectionner un client et un produit.");
            return;
        }

        const newOrder = {
            clientId: selectedClient,
            lignesCommande: [
                {
                    produitId: selectedProduct,
                    quantite: parseInt(quantite, 10)
                }
            ]
        };

        try {
            await orderService.create(newOrder); // أو حسب الخدمة لديك
            navigate("/orders");
        } catch (error) {
            console.error("Erreur création commande:", error);
            alert("Impossible de créer la commande.");
        }
    };

    return (
        <div style={{ maxWidth: "600px", margin: "40px auto", padding: "20px" }}>
            <h2>Nouvelle Commande</h2>

            <form onSubmit={handleSubmit}>
                {/* Select Client */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Client :</label>
                    <select
                        style={{ width: "100%", padding: "8px", marginTop: "5px" }}
                        value={selectedClient}
                        onChange={(e) => setSelectedClient(e.target.value)}
                    >
                        <option value="">Choisir un client</option>
                        {clients.map((c) => {
                            const clientId = c.id || c.idClient;
                            return (
                                <option key={clientId} value={clientId}>
                                    {c.nom} {c.prenom || ""}
                                </option>
                            );
                        })}
                    </select>
                </div>

                {/* Select Produit */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Produit :</label>
                    <select
                        style={{ width: "100%", padding: "8px", marginTop: "5px" }}
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                    >
                        <option value="">Choisir un produit</option>
                        {products.map((p) => {
                            const productId = p.id || p.idProduit;
                            return (
                                <option key={productId} value={productId}>
                                    {p.nom || p.libelle} {p.prix ? `(${p.prix} DH)` : ""}
                                </option>
                            );
                        })}
                    </select>
                </div>

                {/* Quantité */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Quantité :</label>
                    <input
                        type="number"
                        min="1"
                        style={{ width: "100%", padding: "8px", marginTop: "5px" }}
                        value={quantite}
                        onChange={(e) => setQuantite(e.target.value)}
                    />
                </div>

                {/* Action Buttons */}
                <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                    <button
                        type="button"
                        onClick={() => navigate("/orders")}
                        style={{ padding: "8px 16px" }}
                    >
                        Annuler
                    </button>
                    <button
                        type="submit"
                        style={{ padding: "8px 16px", backgroundColor: "#0056b3", color: "#fff", border: "none", borderRadius: "4px" }}
                    >
                        Enregistrer
                    </button>
                </div>
            </form>
        </div>
    );
}