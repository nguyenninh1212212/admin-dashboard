import { IArtistCreate } from "@/lib/types";
import api from "./axios"; // Giả định 'api' là axios instance đã cấu hình

const artistApi = {
  getArtists: async () => {
    return (await api.get("/artists/manager")).data;
  },
};

export default artistApi;
