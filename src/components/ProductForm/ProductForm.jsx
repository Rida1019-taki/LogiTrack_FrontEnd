import { useEffect, useState } from "react";
import "./ProductForm.css";
import productService from "../../services/productService";

export default function ProductForm({ product, onClose, onSuccess }) {

    const [formData, setFormData] = useState({

        nom: "",

        categorie: "",

        prix: "",

        quantity: ""

    });

    useEffect(() => {

        if (product && product.id) {

            setFormData({

                nom: product.nom,

                categorie: product.categorie,

                prix: product.prix,

                quantity: product.quantity

            });

        }

    }, [product]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({

            ...formData,

            [name]: value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (product && product.id) {

                await productService.update(product.id, formData);

            } else {

                await productService.create(formData);

            }

            onSuccess();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="modal">

            <div className="modal-content">

                <h2>

                    {product?.id ? "Modifier Produit" : "Ajouter Produit"}

                </h2>

                <form onSubmit={handleSubmit}>

                    <input

                        type="text"

                        name="nom"

                        placeholder="Nom"

                        value={formData.nom}

                        onChange={handleChange}

                        required

                    />

                    <input

                        type="text"

                        name="categorie"

                        placeholder="Catégorie"

                        value={formData.categorie}

                        onChange={handleChange}

                        required

                    />

                    <input

                        type="number"

                        name="prix"

                        placeholder="Prix"

                        value={formData.prix}

                        onChange={handleChange}

                        required

                    />

                    <input

                        type="number"

                        name="quantity"

                        placeholder="Stock"

                        value={formData.quantity}

                        onChange={handleChange}

                        required

                    />

                    <div className="buttons">

                        <button type="submit">

                            {product?.id ? "Modifier" : "Ajouter"}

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