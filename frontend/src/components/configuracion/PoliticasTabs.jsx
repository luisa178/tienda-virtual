import React, { useState, useEffect } from "react";
import api from "../../api/axiosClient"; 
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const PoliticasTabs = ({ config, setConfig }) => {
  const [tab, setTab] = useState("envios");
  const [formData, setFormData] = useState({
    politica_envios: "",
    politica_devoluciones: "",
    terminos_condiciones: "",
  });
  const [guardando, setGuardando] = useState(false);

  // ✅ Cargar datos iniciales cuando cambie config
  useEffect(() => {
    if (config) {
      setFormData({
        politica_envios: config.politica_envios || "",
        politica_devoluciones: config.politica_devoluciones || "",
        terminos_condiciones: config.terminos_condiciones || "",
      });
    }
  }, [config]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Guardar políticas
  const handleSave = async () => {
    try {
      setGuardando(true);

      const res = await api.put("/configuracion/politicas", formData);

      Swal.fire({
        icon: "success",
        title: "Guardado correctamente",
        text:
          res.data.message || "Las políticas se actualizaron correctamente.",
        confirmButtonColor: "#A0522D",
      });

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
          "No se pudieron guardar las políticas.",
        confirmButtonColor: "#A0522D",
      });
    } finally {
      setGuardando(false);
    }
  };

  const tabs = [
    { id: "envios", label: "Política de Envíos" },
    { id: "devoluciones", label: "Política de Devoluciones" },
    { id: "terminos", label: "Términos y Condiciones" },
  ];

  const renderContent = () => {
    switch (tab) {
      case "envios":
        return (
          <textarea
            name="politica_envios"
            value={formData.politica_envios}
            onChange={handleChange}
            rows={10}
            className="w-full border border-[#DEDEDE] rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#E3D9C3] bg-white"
            placeholder="Escribe aquí la política de envíos..."
          />
        );
      case "devoluciones":
        return (
          <textarea
            name="politica_devoluciones"
            value={formData.politica_devoluciones}
            onChange={handleChange}
            rows={10}
            className="w-full border border-[#DEDEDE] rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#E3D9C3] bg-white"
            placeholder="Escribe aquí la política de devoluciones..."
          />
        );
      case "terminos":
        return (
          <textarea
            name="terminos_condiciones"
            value={formData.terminos_condiciones}
            onChange={handleChange}
            rows={10}
            className="w-full border border-[#DEDEDE] rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#E3D9C3] bg-white"
            placeholder="Escribe aquí los términos y condiciones..."
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white border border-[#DEDEDE] rounded-2xl p-5 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 text-[#3B3B3B]">
        Políticas de la Tienda
      </h2>

      {/* Tabs */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-md font-medium transition-all ${
              tab === t.id
                ? "bg-[#A0522D] text-white"
                : "bg-[#E3D9C3] text-[#3B3B3B] hover:bg-[#A0522D] hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Contenido del tab */}
      <div>{renderContent()}</div>

      {/* Botón guardar */}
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

export default PoliticasTabs;


