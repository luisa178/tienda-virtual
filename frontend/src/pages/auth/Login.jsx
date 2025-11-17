import React, { useState } from "react";
import axios from "axios";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Mostrar mensaje si viene de una ruta protegida
  const mensajeLogin = sessionStorage.getItem("redirect_after_login")
    ? "Debes iniciar sesión para continuar con tu compra."
    : "";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/auth/login", {
        email,
        password,
      });

      const user = res.data.data.user;
      const token = res.data.data.token;

      // Guardar token y usuario
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // 🔥 Guardar rol
      localStorage.setItem("rol", user.rol);

      const rol = user.rol;

      // ============================================================
      // 🔥 SI VENÍA DE UNA RUTA PROTEGIDA (EJ: /checkout)
      // ============================================================
      const redirectPath = sessionStorage.getItem("redirect_after_login");

      if (redirectPath) {
        sessionStorage.removeItem("redirect_after_login");
        window.location.href = redirectPath;
        return;
      }

      // 🔥 Redirección para admin
      if (rol === "admin") {
        window.location.href = "/admin";
        return;
      }

      // 🔥 Cliente entrando normal → Home correcto
      window.location.href = "/";

    } catch (err) {
      console.error(err);
      setError("Correo o contraseña incorrectos");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#FBF8F5] px-6">
      <div className="flex flex-col md:flex-row gap-12 items-center justify-center w-full max-w-6xl">

        {/* 🔸 Imagen izquierda */}
        <div className="bg-white rounded-2xl shadow-lg w-full md:w-1/2 h-[550px] flex justify-center items-center p-6">
          <img
            src="/images/login-overol.jpg"
            alt="Login banner"
            className="rounded-xl object-cover w-full h-full"
          />
        </div>

        {/* 🔸 Formulario */}
        <div className="bg-white rounded-2xl shadow-lg w-full md:w-1/2 h-[550px] flex flex-col justify-center p-10">

          <h2 className="text-3xl font-semibold text-gray-800 mb-3 text-center">
            Iniciar sesión
          </h2>

          {mensajeLogin && (
            <p className="text-center text-[#A0522D] text-sm font-medium mb-4">
              {mensajeLogin}
            </p>
          )}

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">Correo</label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={18}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  required
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg 
                  focus:border-[#D4A017] focus:ring-1 focus:ring-[#D4A017] outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-1">Contraseña</label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={18}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  required
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg 
                  focus:border-[#D4A017] focus:ring-1 focus:ring-[#D4A017] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className="mt-2 text-right">
                <a
                  href="/recuperar"
                  className="text-sm text-[#A0522D] font-medium hover:underline"
                >
                  Olvidé mi contraseña
                </a>
              </div>
            </div>

            {/* Mensaje de error */}
            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            {/* Botón */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#A0522D] text-white py-3 rounded-lg hover:bg-[#8c3f21] transition font-medium"
            >
              {loading ? "Ingresando..." : "INGRESAR"}
            </button>
          </form>

          {/* Registro */}
          <p className="text-center text-sm mt-6 text-gray-600">
            ¿Aún no tienes cuenta?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-[#A0522D] font-medium hover:underline"
            >
              Regístrate
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
