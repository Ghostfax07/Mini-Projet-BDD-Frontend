import api from "./api";

export const visitesService = {
  getAll: () => api.get("/visites"),
  create: (data) => api.post("/visites", data),
};
