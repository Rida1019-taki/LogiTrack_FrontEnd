import api from "./api";

const getAll = (page, size) =>
    api.get(`/api/products?page=${page}&size=${size}`);

const getById = (id) =>
    api.get(`/api/products/${id}`);

const getByCategory = (category) =>
    api.get(`/api/products/category/${category}`);

const getByPrice = (prix) =>
    api.get(`/api/products/prix/${prix}`);

const getLowStock = (quantity) =>
    api.get(`/api/products/low-stock?quantity=${quantity}`);

const create = (data) =>
    api.post("/api/products", data);

const update = (id, data) =>
    api.put(`/api/products/${id}`, data);

const remove = (id) =>
    api.delete(`/api/products/${id}`);

export default {

    getAll,

    getById,

    getByCategory,

    getByPrice,

    getLowStock,

    create,

    update,

    delete: remove

};