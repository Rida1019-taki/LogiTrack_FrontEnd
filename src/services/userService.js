import api from "./api"; 

const userService = {
    getAll: () => {
        return api.get("/api/users");
    },

    getById: (id) => {
        return api.get(`/users/${id}`);
    },

    create: (userData) => {
        return api.post("/users", userData);
    },

    delete: (id) => {
        return api.delete(`/users/${id}`);
    },

    update: (id, userData) => {
        return api.put(`/users/${id}`, userData);
    }
};

export default userService;