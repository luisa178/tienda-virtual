import React, { useState } from "react";
import api from "../../api/axiosClient";
import { X, Loader2 } from "lucide-react";

const ModalEditarPerfil = ({ perfil, onClose, onUpdated }) => {
  const [form, setForm] = useState({
    name: perfil?.name || "",
    email: perfil?.email || "",
    telefono: perfil?.telefono || "",
    documento: perfil?.documento || "",
    direccion: perfil?.direccion || "",
    ciudad: perfil?.ciudad || "",
    barrio: perfil?.barrio || "",
  });

  const [loading, setLoading] = useState(false);
  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const guardar = () => {
    setLoading(true);
    setErrores({});

    api
      .put("/perfil", form)
      .then(() => {
        onUpdated();
        onClose();
      })
      .catch((err) => {
        if (err.response?.data?.errors) {
          setErrores(err.response.data.errors);
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center p-4">

      <div className="bg-[#FBF8F5] w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-[#A0522D] text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Editar perfil</h2>

          <button
            onClick={onClose}
            className="hover:bg-white/20 p-1 rounded-full"
          >
            <X size={22} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="text-sm text-gray-700">Nombre completo</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
              />
              {errores.name && (
                <p className="text-red-600 text-sm">{errores.name[0]}</p>
              )}
            </div>

            <div>
              <label className="text-sm text-gray-700">Correo</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
              />
              {errores.email && (
                <p className="text-red-600 text-sm">{errores.email[0]}</p>
              )}
            </div>

            <div>
              <label className="text-sm text-gray-700">Teléfono</label>
              <input
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Documento</label>
              <input
                name="documento"
                value={form.documento}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Dirección</label>
              <input
                name="direccion"
                value={form.direccion}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Ciudad</label>
              <input
                name="ciudad"
                value={form.ciudad}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Barrio</label>
              <input
                name="barrio"
                value={form.barrio}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
              />
            </div>

          </div>
        </div>

        {/* FOOTER */}
        <div className="p-4 flex justify-end bg-[#FBF8F5] border-t border-[#DEDEDE] gap-3">

          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-400 rounded-lg text-gray-700 hover:bg-gray-200 transition"
          >
            Cancelar
          </button>

          <button
            onClick={guardar}
            disabled={loading}
            className="px-4 py-2 bg-[#A0522D] text-white rounded-lg hover:bg-[#8a4427] transition flex items-center gap-2"
          >
            {loading && <Loader2 className="animate-spin" size={18} />}
            Guardar cambios
          </button>

        </div>
      </div>
    </div>
  );
};

export default ModalEditarPerfil;
