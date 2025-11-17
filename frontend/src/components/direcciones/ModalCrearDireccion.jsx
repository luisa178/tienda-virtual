import React, { useState } from "react";
import api from "../../api/axiosClient";
import { X, Loader2 } from "lucide-react";

const ModalCrearDireccion = ({ onClose, onCreated }) => {
  const [form, setForm] = useState({
    nombre: "",
    direccion: "",
    ciudad: "",
    barrio: "",
    telefono: "",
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
      .post("/direcciones", form)
      .then(() => {
        onCreated();   // Refrescar lista
        onClose();     // Cerrar modal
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

      <div className="bg-[#FBF8F5] w-full max-w-lg rounded-2xl shadow-xl overflow-hidden animate-fadeIn">

        {/* HEADER */}
        <div className="bg-[#A0522D] text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Nueva dirección</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-full"
          >
            <X size={22} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">

          <div>
            <label className="text-sm text-gray-700">Nombre de referencia</label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
            />
            {errores.nombre && (
              <p className="text-red-600 text-sm">{errores.nombre[0]}</p>
            )}
          </div>

          <div>
            <label className="text-sm text-gray-700">Dirección</label>
            <input
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
            />
            {errores.direccion && (
              <p className="text-red-600 text-sm">{errores.direccion[0]}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-700">Ciudad</label>
              <input
                name="ciudad"
                value={form.ciudad}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
              />
              {errores.ciudad && (
                <p className="text-red-600 text-sm">{errores.ciudad[0]}</p>
              )}
            </div>

            <div>
              <label className="text-sm text-gray-700">Barrio</label>
              <input
                name="barrio"
                value={form.barrio}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
              />
              {errores.barrio && (
                <p className="text-red-600 text-sm">{errores.barrio[0]}</p>
              )}
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-700">Teléfono</label>
            <input
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg bg-white outline-none"
            />
            {errores.telefono && (
              <p className="text-red-600 text-sm">{errores.telefono[0]}</p>
            )}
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
            Guardar
          </button>

        </div>
      </div>
    </div>
  );
};

export default ModalCrearDireccion;
