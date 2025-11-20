import api from "./axios"; // Giả định 'api' là axios instance đã cấu hình

const adminApi = {
  getTotal: async () => {
    const res = await api.get("/admin");
    return res.data;
  },
};

export default adminApi;
