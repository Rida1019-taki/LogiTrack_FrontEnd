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

    const [size, setSize] = useState(5);

    const [totalPages, setTotalPages] = useState(0);

    const [category, setCategory] = useState("");

    const [product, setProduct] = useState(null);

    useEffect(() => {

        loadProducts();

    }, [page, size]);

    const loadProducts = async () => {

        const response = await productService.getAll(page, size);

        setProducts(response.data.content);

        setTotalPages(response.data.totalPages);

    };

    const searchCategory = async () => {

        if (category === "") {

            loadProducts();

            return;

        }

        const response = await productService.getByCategory(category);

        setProducts(response.data);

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

                            placeholder="Rechercher catégorie..."

                        />

                        <button onClick={() => setProduct({})}>

                            Ajouter

                        </button>

                    </div>

                    <ProductList

                        products={products}

                        onEdit={setProduct}

                        onRefresh={loadProducts}

                    />

                    <Pagination

                        page={page}

                        totalPages={totalPages}

                        onPageChange={setPage}

                    />

                    {

                        product !== null &&

                        <ProductForm

                            product={product}

                            onClose={() => setProduct(null)}

                            onSuccess={() => {

                                setProduct(null);

                                loadProducts();

                            }}

                        />

                    }

                </main>

            </div>

        </>

    );

}