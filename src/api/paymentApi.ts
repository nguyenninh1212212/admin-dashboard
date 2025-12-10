import api from "./axios";

const paymentApi = {
  getAllPayments: () => api.get("/payments/all"),
};

export default paymentApi;
