import api from "./axios";

const songApi = {
  getSongs: async (params = { page: 1, size: 10 }) =>
    (await api.get("/songs", { params })).data,

  // SỬA ĐỔI: Thêm .data để hàm này trả về đúng dữ liệu bài hát
  getSongById: async (id?: string) => (await api.get(`/songs/${id}`)).data,

  createSong: async (formData: FormData) =>
    await api.post("/songs", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),

  updateSong: async (id: string, formData: FormData) =>
    await api.patch(`/songs/${id}`, formData),

  deleteSong: async (songId: string) =>
    await api.delete("/songs/:id", { params: songId }),
};

export default songApi;
