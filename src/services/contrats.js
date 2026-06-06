import api from "./api";

export const contratsService = {
  getAll: () => api.get("/contrats"),
  create: (data) => api.post("/contrats", data),
};
