import "./ProductList.css";
import { Link } from "react-router-dom";
import productService from "../../services/productService";

export default function ProductList({ products, onEdit, onRefresh }) {

    const role = localStorage.getItem("role");

    const deleteProduct = async (id) => {

        if (!window.confirm("Supprimer ce produit ?")) return;

        try {

            await productService.delete(id);

            onRefresh();

        } catch (error) {

            console.log(error);

        }

    };

    return (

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

            {

                products.map(product => (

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

                            {

                                (role === "ADMIN" || role === "MANAGER") &&

                                <button

                                    onClick={() => onEdit(product)}

                                >

                                    Modifier

                                </button>

                            }

                            {

                                role === "ADMIN" &&

                                <button

                                    className="delete"

                                    onClick={() => deleteProduct(product.id)}

                                >

                                    Supprimer

                                </button>

                            }

                        </td>

                    </tr>

                ))

            }

            </tbody>

        </table>

    );

}