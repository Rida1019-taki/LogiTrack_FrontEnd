import api from "./api";

const getAll = (page = 0, size = 5, sortOrder = "desc") => {
    return api.get(
        `/api/commande?page=${page}&size=${size}&sort=dateCommande,${sortOrder}`
    );
};

const getById = (id) =>
    api.get(`/api/commande/${id}`);

const create = (data) =>
    api.post("/api/commande", data);

const getByStatus = (status) =>
    api.get(`/api/commande/status/${encodeURIComponent(status)}`);

const getByClient = (clientId) =>
    api.get(`/api/commande/client/${clientId}`);

const updateStatus = (id, statut) =>
    api.patch(`/api/commande/${id}/statut`, { statut });

const addProduct = (id, produitData) =>
    api.post(`/api/commande/${id}/products`, produitData);

const count = () =>
    api.get("/api/commande/count");

const countByStatus = (status) =>
    api.get(`/api/commande/count/${encodeURIComponent(status)}`);

const recent = () =>
    api.get("/api/commande/recent");

const remove = (id) =>
    api.delete(`/api/commande/${id}`);

const orderService = {
    getAll,
    getById,
    create,
    getByStatus,
    getByClient,
    updateStatus,
    addProduct,
    count,
    countByStatus,
    recent,
    remove,
    delete: remove
};

export default orderService;