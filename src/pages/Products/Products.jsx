import "./Products.css";
import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import ProductList from "../../components/ProductList/ProductList";
import AddProductForm from "../../components/ProductForm/ProductForm";
import EditProductForm from "../../components/ProductForm/EditProductForm";

import SearchBar from "../../components/SearchBar/SearchBar";
import Pagination from "../../components/Pagination/Pagination";

import productService from "../../services/productService";

export default function Products() {

    const [products, setProducts] = useState([]);

    const [page, setPage] = useState(0);
    const [size] = useState(5);
    const [totalPages, setTotalPages] = useState(0);

    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");

    const [lowStock, setLowStock] = useState(false);

    const [productToEdit, setProductToEdit] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);

    const [sortOrder, setSortOrder] = useState("asc");

    const role = localStorage.getItem("role");


    const loadProducts = () => {

        productService
            .getAll(page, size, sortOrder)
            .then((response) => {

                setProducts(
                    response.data.content || response.data
                );

                setTotalPages(
                    response.data.totalPages || 1
                );

            })
            .catch((error) => {

                console.log(
                    "Erreur chargement produits :",
                    error
                );

            });
    };


    useEffect(() => {

        if (
            category === "" &&
            price === "" &&
            lowStock === false
        ) {
            loadProducts();
        }

    }, [page, sortOrder]);


    const searchCategory = () => {

        if (category.trim() === "") {
            showAllProducts();
            return;
        }

        productService
            .getByCategory(category)
            .then((response) => {

                setProducts(response.data);
                setTotalPages(1);

                setPrice("");
                setLowStock(false);

            })
            .catch((error) => {

                console.log(
                    "Erreur recherche catégorie :",
                    error
                );

            });
    };


    const searchPrice = () => {

        if (price === "") {
            showAllProducts();
            return;
        }

        productService
            .getByPriceExact(price)
            .then((response) => {

                setProducts(response.data);
                setTotalPages(1);

                setCategory("");
                setLowStock(false);

            })
            .catch((error) => {

                console.log(
                    "Erreur recherche prix :",
                    error
                );

            });
    };


    const showLowStock = () => {

        productService
            .getLowStock(20)
            .then((response) => {

                setProducts(
                    response.data.content || response.data
                );

                setTotalPages(1);

                setCategory("");
                setPrice("");

                setLowStock(true);

            })
            .catch((error) => {

                console.log(
                    "Erreur stock faible :",
                    error
                );

            });
    };


    const showAllProducts = () => {

        setCategory("");
        setPrice("");
        setLowStock(false);
        setPage(0);

        productService
            .getAll(0, size, sortOrder)
            .then((response) => {

                setProducts(
                    response.data.content || response.data
                );

                setTotalPages(
                    response.data.totalPages || 1
                );

            })
            .catch((error) => {

                console.log(
                    "Erreur chargement produits :",
                    error
                );

            });
    };


    const changeSort = (e) => {

        setSortOrder(e.target.value);
        setPage(0);

    };


    const addSuccess = () => {

        setShowAddForm(false);

        showAllProducts();

    };


    const editSuccess = () => {

        setProductToEdit(null);

        showAllProducts();

    };


    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <div className="top">

                        <SearchBar
                            value={category}
                            onChange={setCategory}
                            onSearch={searchCategory}
                            placeholder="Catégorie..."
                        />


                        <div className="search-price-box">

                            <input
                                type="number"
                                placeholder="Prix"
                                value={price}
                                onChange={(e) =>
                                    setPrice(e.target.value)
                                }
                            />

                            <button onClick={searchPrice}>
                                Filtrer Prix
                            </button>

                        </div>


                        <select
                            value={sortOrder}
                            onChange={changeSort}
                        >

                            <option value="asc">
                                Nom A → Z
                            </option>

                            <option value="desc">
                                Nom Z → A
                            </option>

                        </select>


                        <button onClick={showLowStock}>
                            Stock Faible
                        </button>


                        <button onClick={showAllProducts}>
                            Tous les produits
                        </button>


                        {(role === "ADMIN" ||
                            role === "MANAGER") && (

                            <button
                                onClick={() =>
                                    setShowAddForm(true)
                                }
                            >
                                + Ajouter
                            </button>

                        )}

                    </div>


                    <ProductList
                        products={products}
                        onEdit={setProductToEdit}
                        onRefresh={
                            lowStock
                                ? showLowStock
                                : loadProducts
                        }
                    />


                    {!lowStock &&
                        category === "" &&
                        price === "" && (

                            <Pagination
                                page={page}
                                totalPages={totalPages}
                                onPageChange={setPage}
                            />

                        )}


                    {showAddForm && (

                        <AddProductForm
                            onClose={() =>
                                setShowAddForm(false)
                            }
                            onSuccess={addSuccess}
                        />

                    )}


                    {productToEdit && (

                        <EditProductForm
                            product={productToEdit}
                            onClose={() =>
                                setProductToEdit(null)
                            }
                            onSuccess={editSuccess}
                        />

                    )}

                </main>

            </div>
        </>
    );
}