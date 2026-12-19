import api from "./client";

const data = (promise) => promise.then((res) => res.data);

export const authApi = {
  register: (body) => data(api.post("/auth/register", body)),
  login: (body) => data(api.post("/auth/login", body)),
  me: () => data(api.get("/auth/me")),
};

export const careersApi = {
  list: (params) => data(api.get("/careers", { params })),
  get: (slug) => data(api.get(`/careers/${slug}`)),
};

export const plansApi = {
  list: (params) => data(api.get("/plans", { params })),
  get: (id) => data(api.get(`/plans/${id}`)),
  create: (body) => data(api.post("/plans", body)),
  update: (id, body) => data(api.put(`/plans/${id}`, body)),
  remove: (id) => data(api.delete(`/plans/${id}`)),
};

export const aiApi = {
  recommend: (body) => data(api.post("/ai/recommend", body)),
  plan: (body) => data(api.post("/ai/plan", body)),
  chat: (body) => data(api.post("/ai/chat", body)),
};
