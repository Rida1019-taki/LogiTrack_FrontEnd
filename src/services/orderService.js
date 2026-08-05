import api from "./api";

const getAll = (page, size) =>
    api.get(`/api/commande?page=${page}&size=${size}`);

const getById = (id) =>
    api.get(`/api/commande/${id}`);

const create = (data) =>
    api.post("/api/commande", data);

const getByStatus = (status) =>
    api.get(`/api/commande/status/${status}`);

const getByClient = (id) =>
    api.get(`/api/commande/client/${id}`);

const updateStatus = (id, statut) =>
    api.put(`/api/commande/${id}/status`, {
        statut
    });

const addProduct = (id, produit) =>
    api.post(`/api/commande/${id}/products`, produit);

const remove = (id) =>
    api.delete(`/api/commande/${id}`);

export default {

    getAll,

    getById,

    create,

    getByStatus,

    getByClient,

    updateStatus,

    addProduct,

    delete: remove

};