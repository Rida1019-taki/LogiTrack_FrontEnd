import "./ProductDetails.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import productService from "../../services/productService";

export default function ProductDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [product, setProduct] = useState(null);

    useEffect(() => {

        loadProduct();

    }, []);

    const loadProduct = async () => {

        try {

            const response = await productService.getById(id);

            setProduct(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    if (!product) {

        return <h2>Chargement...</h2>;

    }

    return (

        <>

            <Navbar />

            <div className="layout">

                <Sidebar />

                <div className="details">

                    <h2>Détails du Produit</h2>

                    <div className="card">

                        <p><strong>ID :</strong> {product.id}</p>

                        <p><strong>Nom :</strong> {product.nom}</p>

                        <p><strong>Catégorie :</strong> {product.categorie}</p>

                        <p><strong>Prix :</strong> {product.prix} DH</p>

                        <p><strong>Stock :</strong> {product.quantity}</p>

                        <button
                            onClick={() => navigate("/products")}
                        >
                            Retour
                        </button>

                    </div>

                </div>

            </div>

        </>

    );

}