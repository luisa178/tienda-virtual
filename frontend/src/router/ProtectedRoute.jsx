import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");
  const location = useLocation();

  // Solo bloquear rutas protegidas
  if (!token || !user) {
    // Guardar ruta solicitada
    sessionStorage.setItem("redirect_after_login", location.pathname);

    // Redirigir al login solo desde rutas protegidas
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

