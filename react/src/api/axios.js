import axios from "axios";
import { getToken } from "../services/token.service";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const detail = error?.response?.data?.detail;
    const isSuspended =
      status === 403 && typeof detail === "string" && detail.toLowerCase().includes("suspend");
    if (status === 401 || isSuspended) {
      window.dispatchEvent(
        new CustomEvent("auth:force-logout", { detail: { reason: detail || "Session expirée" } })
      );
    }
    return Promise.reject(error);
  }
);

export default api;
