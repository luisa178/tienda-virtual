import React, { useState } from "react";
import NavbarPublic from "../../components/public/NavbarPublic";
import Footer from "../../components/public/Footer";
import TabsCuenta from "../../components/cuenta/TabsCuenta";
import api from "../../api/axiosClient";
import { Eye, EyeOff, Info, Loader2 } from "lucide-react";

const Configuracion = () => {
  const [passwordActual, setPasswordActual] = useState("");
  const [passwordNueva, setPasswordNueva] = useState("");
  const [passwordConfirmacion, setPasswordConfirmacion] = useState("");
  const [loading, setLoading] = useState(false);

  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);

  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);

  const guardar = (e) => {
    e.preventDefault();
    setLoading(true);
    setMensaje(null);
    setError(null);

    api
      .post("/configuracion/password", {
        password_actual: passwordActual,
        password_nueva: passwordNueva,
        password_confirmacion: passwordConfirmacion,
      })
      .then((res) => {
        setMensaje(res.data.message);
        setPasswordActual("");
        setPasswordNueva("");
        setPasswordConfirmacion("");
      })
      .catch((err) => {
        setError(
          err.response?.data?.message || "Error al cambiar la contraseña."
        );
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      <NavbarPublic />

      <div className="min-h-screen w-full bg-[#FBF8F5] py-10 px-6 flex justify-center">
        <div className="w-full max-w-4xl">

          <h1 className="text-3xl font-semibold text-gray-800 mb-4">Configuración</h1>

          <TabsCuenta />

          <div className="w-full bg-white p-8 rounded-xl shadow-md border border-[#DEDEDE] mt-6">

            <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
              Cambiar Contraseña
            </h2>

            {/* ALERTA DE INFO */}
            <div className="bg-blue-100 text-gray-700 px-4 py-3 rounded-lg flex items-start gap-3 mb-6 border border-blue-200">
              <Info className="text-blue-800 mt-0.5" size={20} />
              <p className="text-sm">
                La contraseña debe tener mínimo 8 caracteres, incluir mayúsculas,
                minúsculas y números.
              </p>
            </div>

            {/* ALERTA OK */}
            {mensaje && (
              <div className="bg-green-100 text-green-800 px-4 py-3 rounded-lg mb-4 border border-green-300">
                {mensaje}
              </div>
            )}

            {/* ALERTA ERROR */}
            {error && (
              <div className="bg-red-100 text-red-800 px-4 py-3 rounded-lg mb-4 border border-red-300">
                {error}
              </div>
            )}

            <form onSubmit={guardar} className="space-y-6">

              {/* CONTRASEÑA ACTUAL */}
              <div>
                <label className="text-sm text-gray-700">Contraseña Actual</label>
                <div className="relative mt-1">
                  <input
                    type={show1 ? "text" : "password"}
                    value={passwordActual}
                    onChange={(e) => setPasswordActual(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg bg-gray-50 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShow1(!show1)}
                    className="absolute right-3 top-2.5 text-gray-500"
                  >
                    {show1 ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              </div>

              {/* NUEVA */}
              <div>
                <label className="text-sm text-gray-700">Contraseña Nueva</label>
                <div className="relative mt-1">
                  <input
                    type={show2 ? "text" : "password"}
                    value={passwordNueva}
                    onChange={(e) => setPasswordNueva(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg bg-gray-50 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShow2(!show2)}
                    className="absolute right-3 top-2.5 text-gray-500"
                  >
                    {show2 ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              </div>

              {/* CONFIRMACION */}
              <div>
                <label className="text-sm text-gray-700">
                  Confirmar Nueva Contraseña
                </label>
                <div className="relative mt-1">
                  <input
                    type={show3 ? "text" : "password"}
                    value={passwordConfirmacion}
                    onChange={(e) => setPasswordConfirmacion(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg bg-gray-50 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShow3(!show3)}
                    className="absolute right-3 top-2.5 text-gray-500"
                  >
                    {show3 ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              </div>

              {/* BOTÓN GUARDAR */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#A0522D] text-white py-3 rounded-lg font-medium hover:bg-[#8d4927] transition flex justify-center items-center gap-2"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  "GUARDAR"
                )}
              </button>

            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Configuracion;
