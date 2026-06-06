import api from "./api";

export const proprietairesService = {
  getAll: () => api.get("/proprietaires"),
};
