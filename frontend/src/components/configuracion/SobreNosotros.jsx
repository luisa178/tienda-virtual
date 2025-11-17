import React, { useState, useEffect } from "react";
import api from "../../api/axiosClient";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const SobreNosotros = ({ config, setConfig }) => {
  const [formData, setFormData] = useState({
    sobre_titulo: "",
    sobre_descripcion: "",
  });
  const [guardando, setGuardando] = useState(false);

  // ✅ Cargar datos cuando cambie la configuración
  useEffect(() => {
    if (config) {
      setFormData({
        sobre_titulo: config.sobre_titulo || "",
        sobre_descripcion: config.sobre_descripcion || "",
      });
    }
  }, [config]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      setGuardando(true);

      const res = await api.put("/configuracion/sobre-nosotros", formData);

      Swal.fire({
        icon: "success",
        title: "Información actualizada",
        text:
          res.data.message ||
          "La sección 'Sobre Nosotros' se guardó correctamente.",
        confirmButtonColor: "#A0522D",
      });

      // ✅ Actualiza la configuración global
      setConfig((prev) => ({
        ...prev,
        ...formData,
      }));
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error al guardar",
        text:
          err.response?.data?.message ||
          "No se pudieron actualizar los datos.",
        confirmButtonColor: "#A0522D",
      });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="bg-white border border-[#DEDEDE] rounded-2xl p-5 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 text-[#3B3B3B]">
        Sección “Sobre Nosotros”
      </h2>

      <div className="space-y-4">
        {/* 🏷️ Título */}
        <div>
          <label className="block text-sm font-medium mb-1 text-[#3B3B3B]">
            Título
          </label>
          <input
            type="text"
            name="sobre_titulo"
            value={formData.sobre_titulo}
            onChange={handleChange}
            placeholder="Ejemplo: Marca Colombiana"
            className="w-full border border-[#DEDEDE] rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#E3D9C3]"
          />
        </div>

        {/* 📝 Descripción */}
        <div>
          <label className="block text-sm font-medium mb-1 text-[#3B3B3B]">
            Descripción
          </label>
          <textarea
            name="sobre_descripcion"
            value={formData.sobre_descripcion}
            onChange={handleChange}
            rows={6}
            placeholder="Escribe aquí una breve descripción sobre tu tienda..."
            className="w-full border border-[#DEDEDE] rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#E3D9C3] bg-white resize-none"
          />
        </div>
      </div>

      <div className="mt-4 text-right">
        <button
          onClick={handleSave}
          disabled={guardando}
          className={`px-6 py-2 rounded-md font-medium text-white transition-all ${
            guardando
              ? "bg-[#E3D9C3] cursor-not-allowed"
              : "bg-[#A0522D] hover:bg-[#8C3F21]"
          }`}
        >
          {guardando ? "Guardando..." : "Guardar Cambios"}
        </button>
      </div>
    </div>
  );
};

export default SobreNosotros;
