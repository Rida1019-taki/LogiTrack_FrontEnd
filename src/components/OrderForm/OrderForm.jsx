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

            const clientsData =
                resClients.data.content || resClients.data || [];

            const productsData =
                resProducts.data.content || resProducts.data || [];

            setClients(clientsData);
            setProducts(productsData);

        } catch (error) {
            console.error("Erreur chargement clients/produits:", error);
        } finally {
            setLoading(false);
        }
    };

    const selectedProductData = products.find(
        (product) =>
            String(product.id || product.idProduit) === String(selectedProduct)
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedClient || !selectedProduct) {
            alert("Veuillez sélectionner un client et un produit.");
            return;
        }

        const quantity = parseInt(quantite, 10);

        if (!quantity || quantity < 1) {
            alert("La quantité doit être supérieure à 0.");
            return;
        }

        const stock = selectedProductData?.quantity ?? 0;

        if (quantity > stock) {
            alert(`Stock insuffisant. Stock disponible : ${stock}`);
            return;
        }

        try {
            const orderResponse = await orderService.create({
                clientId: Number(selectedClient)
            });

            const orderId =
                orderResponse.data.idCommande ||
                orderResponse.data.id;

            if (!orderId) {
                throw new Error("ID de la commande introuvable.");
            }

            await orderService.addProduct(orderId, {
                produitId: Number(selectedProduct),
                quantity: quantity
            });

            navigate("/orders");

        } catch (error) {
            console.error("Erreur création commande:", error);

            const message =
                error.response?.data?.message ||
                error.response?.data ||
                "Impossible de créer la commande.";

            alert(message);
        }
    };

    if (loading) {
        return <p>Chargement...</p>;
    }

    return (
        <div style={{ maxWidth: "600px", margin: "40px auto", padding: "20px" }}>

            <h2>Nouvelle Commande</h2>

            <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: "15px" }}>
                    <label>Client :</label>

                    <select
                        style={{
                            width: "100%",
                            padding: "8px",
                            marginTop: "5px"
                        }}
                        value={selectedClient}
                        onChange={(e) => setSelectedClient(e.target.value)}
                    >
                        <option value="">
                            Choisir un client
                        </option>

                        {clients.map((client) => {
                            const clientId =
                                client.id || client.idClient;

                            return (
                                <option
                                    key={clientId}
                                    value={clientId}
                                >
                                    {client.nom}
                                </option>
                            );
                        })}
                    </select>
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Produit :</label>

                    <select
                        style={{
                            width: "100%",
                            padding: "8px",
                            marginTop: "5px"
                        }}
                        value={selectedProduct}
                        onChange={(e) => {
                            setSelectedProduct(e.target.value);
                            setQuantite(1);
                        }}
                    >
                        <option value="">
                            Choisir un produit
                        </option>

                        {products.map((product) => {
                            const productId =
                                product.id || product.idProduit;

                            return (
                                <option
                                    key={productId}
                                    value={productId}
                                    disabled={product.quantity <= 0}
                                >
                                    {product.nom} - {product.prix} DH
                                    {" "}(
                                    Stock: {product.quantity}
                                    )
                                </option>
                            );
                        })}
                    </select>
                </div>

                {selectedProductData && (
                    <p>
                        Stock disponible :{" "}
                        <strong>
                            {selectedProductData.quantity}
                        </strong>
                    </p>
                )}

                <div style={{ marginBottom: "15px" }}>
                    <label>Quantité :</label>

                    <input
                        type="number"
                        min="1"
                        max={selectedProductData?.quantity || 1}
                        style={{
                            width: "100%",
                            padding: "8px",
                            marginTop: "5px"
                        }}
                        value={quantite}
                        onChange={(e) => setQuantite(e.target.value)}
                    />
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: "10px",
                        justifyContent: "flex-end"
                    }}
                >
                    <button
                        type="button"
                        onClick={() => navigate("/orders")}
                        style={{
                            padding: "8px 16px"
                        }}
                    >
                        Annuler
                    </button>

                    <button
                        type="submit"
                        style={{
                            padding: "8px 16px",
                            backgroundColor: "#0056b3",
                            color: "#fff",
                            border: "none",
                            borderRadius: "4px"
                        }}
                    >
                        Enregistrer
                    </button>
                </div>

            </form>
        </div>
    );
}