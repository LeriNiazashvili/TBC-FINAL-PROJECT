import axios from "axios";

export const TOKEN_KEY = "fc_token";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 45000, // AI მოთხოვნებს რამდენიმე წამი შეიძლება დასჭირდეს
});

// ყველა მოთხოვნას JWT ტოკენს ვუმატებთ
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ვადაგასული/არასწორი ტოკენის შემთხვევაში მომხმარებელს გამოვიყვანთ სისტემიდან
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || "";
    const isAuthCall = url.includes("/auth/login") || url.includes("/auth/register");
    if (error.response?.status === 401 && !isAuthCall && localStorage.getItem(TOKEN_KEY)) {
      localStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new Event("auth:logout"));
    }
    return Promise.reject(error);
  }
);

export default api;
