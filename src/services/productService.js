import api from "./api";

const getAll = (page = 0, size = 10, sortOrder = "asc") => {
    return api.get(
        `/api/products?page=${page}&size=${size}&sort=nom,${sortOrder}`
    );
};

const getById = (id) =>
    api.get(`/api/products/${id}`);

const getByCategory = (category) =>
    api.get(`/api/products/category/${category}`);

const getByPriceLessThan = (prix) =>
    api.get(`/api/products/prix/${prix}`);

const getByPriceExact = (prix) =>
    api.get(`/api/products/prix/exact/${Number(prix)}`);

const getLowStock = (quantity = 5) =>
    api.get(`/api/products/low-stock?quantity=${quantity}`);

const count = () =>
    api.get("/api/products/count");

const topProduct = () =>
    api.get("/api/products/top-product");

const create = (data) =>
    api.post("/api/products", data);

const update = (id, data) =>
    api.put(`/api/products/${id}`, data);

const remove = (id) =>
    api.delete(`/api/products/${id}`);

const productService = {
    getAll,
    getById,
    getByCategory,
    getByPrice: getByPriceLessThan,      
    getByMaxPrice: getByPriceLessThan,   
    getByPriceExact,                     
    getLowStock,
    count,
    topProduct,
    create,
    update,
    remove,
    delete: remove
};

export default productService;