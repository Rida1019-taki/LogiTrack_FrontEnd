import "./Products.css";
import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import ProductList from "../../components/ProductList/ProductList";
import ProductForm from "../../components/ProductForm/ProductForm";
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
    const [isLowStockFilter, setIsLowStockFilter] = useState(false);

    const [product, setProduct] = useState(null);
    const [sortOrder, setSortOrder] = useState("asc");

    const loadProducts = async () => {
        try {
            const response = await productService.getAll(
                page,
                size,
                sortOrder
            );

            setProducts(response.data.content || response.data);
            setTotalPages(response.data.totalPages || 1);
        } catch (error) {
            console.error("Erreur chargement produits:", error);
        }
    };

    useEffect(() => {
        if (!isLowStockFilter && !category && !price) {
            loadProducts();
        }
    }, [page, size, sortOrder]);

    const searchCategory = async () => {
        if (category.trim() === "") {
            handleResetFilters();
            return;
        }

        try {
            const response = await productService.getByCategory(category);

            setProducts(response.data);
            setTotalPages(1);
            setPrice("");
            setIsLowStockFilter(false);
        } catch (error) {
            console.error("Erreur recherche catégorie:", error);
        }
    };

    const searchPrice = async () => {
        if (!price) {
            handleResetFilters();
            return;
        }

        try {
            const response = await productService.getByPriceExact(price);

            setProducts(response.data);
            setTotalPages(1);
            setCategory("");
            setIsLowStockFilter(false);
        } catch (error) {
            console.error("Erreur recherche prix exact:", error);
        }
    };

    const handleLowStock = async () => {
        try {
            const response = await productService.getLowStock(20);

            setProducts(response.data.content || response.data);
            setTotalPages(1);
            setCategory("");
            setPrice("");
            setIsLowStockFilter(true);
        } catch (error) {
            console.error("Erreur produits stock faible:", error);
        }
    };

    const handleResetFilters = () => {
        setCategory("");
        setPrice("");
        setIsLowStockFilter(false);
        setPage(0);
    };

    const handleSortChange = (e) => {
        setSortOrder(e.target.value);
        setPage(0);
    };

    return (
        <>
            <Navbar />

            <div className="layout">
                <Sidebar />

                <main className="content">

                    <div
                        className="top"
                        style={{
                            flexWrap: "wrap",
                            gap: "10px",
                            alignItems: "center"
                        }}
                    >

                        <SearchBar
                            value={category}
                            onChange={setCategory}
                            onSearch={searchCategory}
                            placeholder="Catégorie..."
                        />

                        <div
                            className="search-price-box"
                            style={{
                                display: "flex",
                                gap: "5px",
                                alignItems: "center"
                            }}
                        >
                            <input
                                type="number"
                                placeholder="Prix Exact (DH)"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                style={{
                                    padding: "8px",
                                    borderRadius: "4px",
                                    border: "1px solid #ccc"
                                }}
                            />

                            <button onClick={searchPrice}>
                                Filtrer Prix
                            </button>
                        </div>

                        <select
                            className="sort-select"
                            value={sortOrder}
                            onChange={handleSortChange}
                        >
                            <option value="asc">
                                Nom : A → Z
                            </option>

                            <option value="desc">
                                Nom : Z → A
                            </option>
                        </select>

                        <button
                            onClick={handleLowStock}
                            style={{
                                backgroundColor: isLowStockFilter
                                    ? "#dc2626"
                                    : "#f59e0b",
                                color: "#fff",
                                fontWeight: "bold"
                            }}
                        >
                            {isLowStockFilter
                                ? "Stock Faible (Actif ⚠️)"
                                : "Stock Faible ⚠️"}
                        </button>

                        <button
                            onClick={handleResetFilters}
                            style={{
                                backgroundColor: "#64748b",
                                color: "#fff"
                            }}
                        >
                            Tous les produits
                        </button>

                        <button
                            onClick={() => setProduct({})}
                            style={{
                                backgroundColor: "#2563eb",
                                color: "#fff"
                            }}
                        >
                            + Ajouter
                        </button>

                    </div>

                    <ProductList
                        products={products}
                        onEdit={setProduct}
                        onRefresh={
                            isLowStockFilter
                                ? handleLowStock
                                : loadProducts
                        }
                    />

                    {!isLowStockFilter && !category && !price && (
                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    )}

                    {product !== null && (
                        <ProductForm
                            product={product}
                            onClose={() => setProduct(null)}
                            onSuccess={() => {
                                setProduct(null);

                                if (isLowStockFilter) {
                                    handleLowStock();
                                } else {
                                    loadProducts();
                                }
                            }}
                        />
                    )}

                </main>
            </div>
        </>
    );
}