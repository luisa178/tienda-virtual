import { useEffect } from "react";
import api from "../../api/axiosClient";

export default function Logout() {
  useEffect(() => {
    const logoutUser = async () => {
      try {
        await api.post("/auth/logout");
      } catch (error) {
        console.error("Error al cerrar sesión:", error);
      } finally {
        // 🔹 Limpiar todo
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        sessionStorage.removeItem("redirect_after_login");

        // 🔹 Redirigir siempre al home
        window.location.href = "/";
      }
    };

    logoutUser();
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-[#FBF8F5] text-[#3B3B3B]">
      Cerrando sesión...
    </div>
  );
}
