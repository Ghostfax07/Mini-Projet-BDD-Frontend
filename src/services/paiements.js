import api from "./api";

export const paiementsService = {
  getAll: () => api.get("/paiements"),
  create: (data) => api.post("/paiements", data),
};
