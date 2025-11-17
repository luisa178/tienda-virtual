import React, { useState } from "react";
import api from "../../api/axiosClient";
import { X, Trash2, Loader2 } from "lucide-react";

const ModalEliminarDireccion = ({ direccion, onClose, onDeleted }) => {
  const [loading, setLoading] = useState(false);

  const eliminar = () => {
    setLoading(true);

    api
      .delete(`/direcciones/${direccion.id}`)
      .then(() => {
        onDeleted(); // refresca lista
        onClose();   // cierra modal
      })
      .catch((err) => {
        console.error("Error eliminando dirección:", err);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-center items-center p-4">

      <div className="bg-[#FBF8F5] w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-fadeIn">

        {/* HEADER */}
        <div className="flex justify-between items-center bg-[#A0522D] text-white px-6 py-4">
          <h2 className="text-lg font-semibold">Eliminar dirección</h2>

          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-full"
          >
            <X size={22} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">
          <p className="text-gray-800 leading-relaxed">
            ¿Estás segura de que deseas eliminar la dirección:
            <span className="font-semibold"> "{direccion.nombre}"</span>?
          </p>

          <p className="text-sm text-gray-600">
            Esta acción no se puede deshacer.
          </p>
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
            onClick={eliminar}
            disabled={loading}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-2"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Trash2 size={18} />
            )}
            Eliminar
          </button>

        </div>

      </div>
    </div>
  );
};

export default ModalEliminarDireccion;
