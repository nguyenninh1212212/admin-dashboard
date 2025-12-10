import api from "./axios"; // Giả định 'api' là axios instance đã cấu hình

const adminApi = {
  getTotal: async () => {
    const res = await api.get("/admin");
    return res.data;
  },
  ban: async ({
    ban,
    isBan,
    id,
  }: {
    ban: string;
    isBan: boolean;
    id: string;
  }) => {
    await api.post(`/admin/${ban}/${id}`, { isBan: isBan });
  },
};

export default adminApi;
