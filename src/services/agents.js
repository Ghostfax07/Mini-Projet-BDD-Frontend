import api from "./api";

export const agentsService = {
  getAll: () => api.get("/agents"),
};
