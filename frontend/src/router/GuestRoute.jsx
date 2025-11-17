import { Navigate } from "react-router-dom";

const GuestRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const rol = localStorage.getItem("rol");

  // Si está logueado, redirigir según rol
  if (token) {
    if (rol === "admin") {
      return <Navigate to="/admin" replace />;
    }
    // Cliente → home real
    return <Navigate to="/" replace />;
  }

  return children;
};

export default GuestRoute;
