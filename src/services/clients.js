import api from "./api";

export const clientsService = {
  getAll: () => api.get("/clients"),
  create: (data) => api.post("/clients", data),
  getHistorique: (numClient) => api.get(`/clients/${numClient}/historique`),
};
