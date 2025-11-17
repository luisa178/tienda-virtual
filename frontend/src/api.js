import axios from "axios";

// Configuración de Axios para usar la URL del backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default api;
