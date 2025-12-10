import api from "./axios";

const songApi = {
  getSongs: async () => (await api.get("/songs/manager")).data,

  deleteSong: async (id: string) => await api.delete(`/songs/${id}`),
};

export default songApi;
