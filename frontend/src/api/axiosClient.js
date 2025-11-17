import axios from "axios";

// ⚙️ Toma la URL base sin repetir el /api
export const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, ""); // evita doble barra final

const api = axios.create({
  baseURL: API_URL, // ← deja solo http://localhost:8000/api
  headers: {
    Accept: "application/json",
  },
  withCredentials: true,
});

// 🔐 Interceptor: token para zonas admin
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ⚠️ Manejo de 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;





