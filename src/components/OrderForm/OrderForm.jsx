import "./OrderForm.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import clientService from "../../services/clientService";
import productService from "../../services/productService";
import orderService from "../../services/orderService";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
    clientId: yup
        .string()
        .required("Veuillez choisir un client"),

    produitId: yup
        .string()
        .required("Veuillez choisir un produit"),

    quantity: yup
        .number()
        .typeError("La quantité doit être un nombre")
        .min(1, "La quantité doit être supérieure à 0")
        .required("La quantité est obligatoire")
});

export default function OrderForm() {
    const navigate = useNavigate();

    const [clients, setClients] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            clientId: "",
            produitId: "",
            quantity: 1
        }
    });

    const selectedProduct = watch("produitId");

    useEffect(() => {
        getClients();
        getProducts();
    }, []);

    const getClients = async () => {
        try {
            const response = await clientService.getAll();

            setClients(
                response.data.content || response.data || []
            );
        } catch (error) {
            console.error("Erreur clients :", error);
        }
    };

    const getProducts = async () => {
        try {
            const response = await productService.getAll();

            setProducts(
                response.data.content || response.data || []
            );
        } catch (error) {
            console.error("Erreur produits :", error);
        }
    };

    const selectedProductData = products.find(
        (product) =>
            String(product.id) === String(selectedProduct)
    );

    const onSubmit = async (data) => {
        const quantity = Number(data.quantity);

        if (!selectedProductData) {
            alert("Veuillez choisir un produit.");
            return;
        }

        if (quantity > selectedProductData.quantity) {
            alert(
                `Stock insuffisant. Stock disponible : ${selectedProductData.quantity}`
            );
            return;
        }

        const order = {
            clientId: Number(data.clientId),
            produits: [
                {
                    produitId: Number(data.produitId),
                    quantity: quantity
                }
            ]
        };

        try {
            setLoading(true);

            await orderService.create(order);

            alert("Commande créée avec succès");

            navigate("/orders");
        } catch (error) {
            console.error("Erreur complète :", error);

            if (error.response) {
                console.error("Status :", error.response.status);
                console.error("Data :", error.response.data);
            }

            if (error.response?.status === 403) {
                alert(
                    "Accès refusé. Votre compte n'a pas les permissions nécessaires."
                );
            } else if (error.response?.status === 400) {
                alert(
                    error.response?.data?.message ||
                    "Les données de la commande sont invalides."
                );
            } else {
                alert(
                    "Erreur lors de la création de la commande."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="order-form">
            <h2>Nouvelle Commande</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="clientId">
                        Client :
                    </label>

                    <select
                        id="clientId"
                        {...register("clientId")}
                    >
                        <option value="">
                            Choisir un client
                        </option>

                        {clients.map((client) => (
                            <option
                                key={client.id}
                                value={client.id}
                            >
                                {client.nom}
                            </option>
                        ))}
                    </select>

                    {errors.clientId && (
                        <p className="error">
                            {errors.clientId.message}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="produitId">
                        Produit :
                    </label>

                    <select
                        id="produitId"
                        {...register("produitId")}
                    >
                        <option value="">
                            Choisir un produit
                        </option>

                        {products.map((product) => (
                            <option
                                key={product.id}
                                value={product.id}
                                disabled={product.quantity <= 0}
                            >
                                {product.nom}
                                {" - "}
                                {product.prix}
                                {" DH - Stock : "}
                                {product.quantity}
                            </option>
                        ))}
                    </select>

                    {errors.produitId && (
                        <p className="error">
                            {errors.produitId.message}
                        </p>
                    )}
                </div>

                {selectedProductData && (
                    <p className="stock-info">
                        Stock disponible :{" "}
                        <strong>
                            {selectedProductData.quantity}
                        </strong>
                    </p>
                )}

                <div>
                    <label htmlFor="quantity">
                        Quantité :
                    </label>

                    <input
                        id="quantity"
                        type="number"
                        min="1"
                        max={selectedProductData?.quantity || 1}
                        {...register("quantity")}
                    />

                    {errors.quantity && (
                        <p className="error">
                            {errors.quantity.message}
                        </p>
                    )}
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        onClick={() => navigate("/orders")}
                        disabled={loading}
                    >
                        Annuler
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Création..."
                            : "Enregistrer"}
                    </button>
                </div>
            </form>
        </div>
    );
}
