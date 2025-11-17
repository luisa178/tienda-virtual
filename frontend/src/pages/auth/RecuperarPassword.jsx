import React, { useState } from "react";
import NavbarPublic from "../../components/public/NavbarPublic";
import Footer from "../../components/public/Footer";
import axios from "axios";
import { Mail } from "lucide-react";

const RecupPassword = () => {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("http://127.0.0.1:8000/api/auth/reset-password-request", {
        email,
      });

      setEnviado(true);
    } catch (err) {
      console.log(err);
      setError("No pudimos enviar el enlace. Verifica el correo ingresado.");
    }
  };

  return (
    <>
      <NavbarPublic />

      <main className="min-h-screen bg-[#FBF8F5] px-4 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

          {/* Imagen izquierda */}
          <div className="w-full md:w-1/2">
            <img
              src="/images/login-overol.jpg"
              alt="Recuperación"
              className="rounded-2xl shadow-lg w-full object-cover max-h-[550px]"
            />
          </div>

          {/* Tarjeta del formulario */}
          <div className="w-full md:w-1/2 bg-white rounded-2xl shadow-lg p-10 border border-[#E3D9C3]">

            <h2 className="text-2xl md:text-3xl font-semibold text-[#3B3B3B] mb-3">
              Recuperar Contraseña
            </h2>

            <p className="text-[#4B3C2E] text-sm mb-6 leading-relaxed">
              Por favor, introduce tu dirección de correo electrónico asociada a tu cuenta.
              Te enviaremos un enlace para restablecer tu contraseña.
            </p>

            {/* Si ya fue enviado */}
            {enviado ? (
              <div className="bg-green-100 text-green-700 border border-green-300 rounded-lg p-4 mb-4">
                ✔ El enlace ha sido enviado a tu correo.
              </div>
            ) : null}

            {error && (
              <div className="bg-red-100 text-red-700 border border-red-300 rounded-lg p-4 mb-4">
                {error}
              </div>
            )}

            {!enviado && (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Correo electrónico
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-2.5 text-gray-400"
                    />

                    <input
                      type="email"
                      placeholder="correo@ejemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-10 pr-3 py-2 border border-[#D6D3D1] rounded-lg 
                      focus:border-[#D4A017] focus:ring-1 focus:ring-[#D4A017] outline-none"
                    />
                  </div>
                </div>

                {/* Botón enviar */}
                <button
                  type="submit"
                  className="w-full py-3 bg-[#A0522D] text-white font-semibold rounded-lg hover:bg-[#8C3F21] transition"
                >
                  RECUPERAR CONTRASEÑA
                </button>
              </form>
            )}

            {/* Botón volver */}
            <a
              href="/login"
              className="block w-full text-center mt-4 py-3 rounded-lg bg-[#F3ECE3] text-[#A0522D] font-semibold hover:bg-[#E8E0D4] transition"
            >
              REGRESAR AL INICIO
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default RecupPassword;
