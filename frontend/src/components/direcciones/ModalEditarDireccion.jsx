import React, { useState } from "react";
import api from "../../api/axiosClient";
import { X, Loader2 } from "lucide-react";

const ModalEditarDireccion = ({ direccion, onClose, onUpdated }) => {
  const [form, setForm] = useState({
    nombre: direccion?.nombre || "",
    direccion: direccion?.direccion || "",
    ciudad: direccion?.ciudad || "",
    barrio: direccion?.barrio || "",
    telefono: direccion?.telefono || "",
  });

  const [loading, setLoading] = useState(false);
  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const actualizar = () => {
    setLoading(true);
    setErrores({});

    api
      .put(`/direcciones/${direccion.id}`, form)
      .then(() => {
        onUpdated(); // refresca lista
        onClose();   // cierra modal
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
          <h2 className="text-lg font-semibold">Editar dirección</h2>

          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-full"
          >
            <X size={22} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">

          {/* Nombre */}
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

          {/* Dirección */}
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

          {/* Ciudad/Barrio */}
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
               <label className="text-sm font-medium">Barrio</label>
               <input
               type="text"
               value={form.barrio}
               onChange={(e) => setForm({ ...form, barrio: e.target.value })}
               className="w-full border rounded-lg px-3 py-2"
               />
              </div>


          </div>

          {/* Teléfono */}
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
        <div className="p-4 flex justify-end gap-3 bg-[#FBF8F5] border-t border-[#DEDEDE]">

          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-400 rounded-lg text-gray-700 hover:bg-gray-200 transition"
          >
            Cancelar
          </button>

          <button
            onClick={actualizar}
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

export default ModalEditarDireccion;
