import axios from "axios";

// 🌐 URL base del backend desde tu archivo .env
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// 🟢 Instancia pública (sin token, sin credenciales)
const apiPublic = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: "application/json",
  },
  withCredentials: false, // 🚫 No enviar cookies ni cabeceras de sesión
});

export default apiPublic;
