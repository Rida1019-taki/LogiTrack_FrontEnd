import "./ProductList.css";
import { Link } from "react-router-dom";
import { useState } from "react";

import productService from "../../services/productService";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";

export default function ProductList({
    products = [],
    onEdit,
    onRefresh
}) {

    const role = localStorage.getItem("role");

    const [productToDelete, setProductToDelete] = useState(null);

    const deleteProduct = (product) => {

        if (!product.id) {
            return;
        }

        setProductToDelete(product);
    };

    const confirmDelete = () => {

        if (!productToDelete) {
            return;
        }

        productService.delete(productToDelete.id)
            .then(() => {
                onRefresh();
            })
            .catch((error) => {
                console.log(error);
                alert("Impossible de supprimer le produit.");
            })
            .finally(() => {
                setProductToDelete(null);
            });
    };

    const cancelDelete = () => {
        setProductToDelete(null);
    };

    return (
        <>
            <table className="table">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Catégorie</th>
                        <th>Prix</th>
                        <th>Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {products.length > 0 ? (

                        products.map((product) => (

                            <tr key={product.id}>

                                <td>{product.id}</td>

                                <td>{product.nom}</td>

                                <td>{product.categorie}</td>

                                <td>{product.prix} DH</td>

                                <td>{product.quantity}</td>

                                <td>

                                    <Link to={`/products/${product.id}`}>
                                        Voir
                                    </Link>

                                    {(role === "ADMIN" ||
                                        role === "MANAGER") && (

                                        <button
                                            onClick={() =>
                                                onEdit(product)
                                            }
                                        >
                                            Modifier
                                        </button>

                                    )}

                                    {role === "ADMIN" && (

                                        <button
                                            className="delete"
                                            onClick={() =>
                                                deleteProduct(product)
                                            }
                                        >
                                            Supprimer
                                        </button>

                                    )}

                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>
                            <td colSpan="6">
                                Aucun produit trouvé.
                            </td>
                        </tr>

                    )}

                </tbody>

            </table>

            {productToDelete && (

                <ConfirmDialog
                    message={
                        `Voulez-vous vraiment supprimer le produit "${productToDelete.nom}" ?`
                    }
                    onConfirm={confirmDelete}
                    onCancel={cancelDelete}
                />

            )}
        </>
    );
}