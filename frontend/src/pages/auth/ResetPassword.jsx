import React, { useState } from "react";
import axios from "axios";
import { Lock, Eye, EyeOff } from "lucide-react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // 🔥 LEER EMAIL DESDE LA URL
  const email = searchParams.get("email");

  const [password, setPassword] = useState("");
  const [password_confirmation, setPasswordConfirmation] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showPass2, setShowPass2] = useState(false);

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);

    try {
      await axios.post("http://127.0.0.1:8000/api/auth/reset-password", {
        token,
        email, // 👈🔥 CORRECCIÓN IMPORTANTE
        password,
        password_confirmation,
      });

      setMsg("Tu contraseña fue restablecida correctamente.");

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      console.log(err);

      setError(
        err.response?.data?.message ||
          "No se pudo restablecer la contraseña."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF8F5] flex flex-col">
      {/* ----- CONTENIDO ----- */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 py-14 px-6 items-start">
        
        {/* Imagen izquierda */}
        <div className="w-full md:w-1/2 bg-white rounded-2xl shadow-lg p-4">
          <img
            src="/images/login-overol.jpg"
            alt="Reset"
            className="rounded-xl object-cover w-full h-[480px]"
          />
        </div>

        {/* Card derecha */}
        <div className="w-full md:w-1/2 bg-white rounded-2xl shadow-lg p-10 border border-[#E3E3E3]">
          
          <h2 className="text-2xl font-bold text-[#333] mb-4">
            Restablecer Contraseña
          </h2>

          <p className="text-sm text-gray-600 mb-6">
            Introduce tu nueva contraseña
          </p>

          {/* Tooltip de info */}
          <div className="bg-[#d7e4f3] text-[#29456c] text-xs p-3 rounded-lg border border-[#bcd0e8] mb-6">
            La contraseña debe tener mínimo 8 caracteres, incluir mayúsculas, minúsculas y números.
          </div>

          {/* Mensaje si NO hay email */}
          {!email && (
            <p className="text-red-500 text-sm mb-4">
              Enlace inválido: falta el email en la URL.
            </p>
          )}

          <form onSubmit={handleReset} className="space-y-5">

            {/* Password */}
            <div>
              <label className="block text-sm text-gray-700 mb-1">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={18} />

                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Nueva contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-10 py-2 border rounded-lg bg-[#F6F6F6] focus:ring-[#A0522D]"
                />

                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirmación */}
            <div>
              <label className="block text-sm text-gray-700 mb-1">Confirmación de contraseña</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={18} />

                <input
                  type={showPass2 ? "text" : "password"}
                  placeholder="Confirmar contraseña"
                  value={password_confirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  required
                  className="w-full pl-10 pr-10 py-2 border rounded-lg bg-[#F6F6F6] focus:ring-[#A0522D]"
                />

                <button
                  type="button"
                  onClick={() => setShowPass2(!showPass2)}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showPass2 ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Mensajes */}
            {error && <p className="text-red-500 text-sm">{error}</p>}
            {msg && <p className="text-green-600 text-sm">{msg}</p>}

            {/* Botón */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#A0522D] text-white rounded-lg font-semibold hover:bg-[#8C3F21] transition"
            >
              {loading ? "Guardando..." : "GUARDAR"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
