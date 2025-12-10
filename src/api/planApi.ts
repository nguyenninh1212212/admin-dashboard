import api from "./axios";

const planApi = {
  getPlans: async () => (await api.get("/plans")).data,

  createPlan: async (planData: any) =>
    (await api.post("/plans", planData)).data,

  updatePlan: async (id: string, planData: any) =>
    (await api.patch(`/plans/${id}`, planData)).data,
};

export default planApi;
