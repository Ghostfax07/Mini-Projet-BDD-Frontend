import api from "./api";

export const biensService = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return api.get(`/biens${params ? `?${params}` : ""}`);
  },
  create: (data) => api.post("/biens", data),
  updateStatut: (ref, statut) => api.patch(`/biens/${ref}/statut`, { statut }),
};
