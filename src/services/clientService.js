import api from "./api";

const getAll = (page = 0, size = 10, sortOrder = "asc") =>
    api.get(
        `/api/clients?page=${page}&size=${size}&sort=nom,${sortOrder}`
    );

const search = (nom) =>
    api.get(`/api/clients/search?nom=${nom}`);

const getById = (id) =>
    api.get(`/api/clients/${id}`);

const create = (data) =>
    api.post("/api/clients", data);

const update = (id, data) =>
    api.put(`/api/clients/${id}`, data);

const count = () =>
    api.get("/api/clients/count");

const remove = (id) =>
    api.delete(`/api/clients/${id}`);

export default {
    getAll,
    search,
    getById,
    create,
    update,
    count,
    delete: remove
};