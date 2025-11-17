import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import Select from "react-select";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const OfertasYMasVendidos = ({ config, setConfig }) => {
  const [productos, setProductos] = useState([]);
  const [formData, setFormData] = useState({
    ofertas_visibles: Array.isArray(config?.ofertas_visibles)
      ? config.ofertas_visibles
      : [],
    mas_vendidos_manual: Array.isArray(config?.mas_vendidos_manual)
      ? config.mas_vendidos_manual
      : [],
  });
  const [guardando, setGuardando] = useState(false);

  // 🔹 Cargar productos disponibles
  useEffect(() => {
    api
      .get("/productos")
      .then((res) => {
        const data = res.data.data || res.data;
        setProductos(
          data.map((p) => ({
            value: p.id,
            label: p.nombre,
          }))
        );
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Error al cargar productos",
          text: "No se pudieron obtener los productos.",
          confirmButtonColor: "#A0522D",
        });
      });
  }, []);

  // 🔹 Actualizar si cambia la configuración
  useEffect(() => {
    setFormData({
      ofertas_visibles: Array.isArray(config?.ofertas_visibles)
        ? config.ofertas_visibles
        : [],
      mas_vendidos_manual: Array.isArray(config?.mas_vendidos_manual)
        ? config.mas_vendidos_manual
        : [],
    });
  }, [config]);

  // 🔹 Cambiar selección de ofertas
  const handleSelectOfertas = (selected) => {
    setFormData({
      ...formData,
      ofertas_visibles: selected.map((opt) => opt.value),
    });
  };

  // 🔹 Cambiar selección de más vendidos
  const handleSelectMasVendidos = (selected) => {
    setFormData({
      ...formData,
      mas_vendidos_manual: selected.map((opt) => opt.value),
    });
  };

  // 🔹 Guardar cambios (forzando mostrar_mas_vendidos = true)
  const handleSave = async () => {
    try {
      setGuardando(true);
      const payload = {
        ...formData,
        mostrar_mas_vendidos: true, // 👈 Evita error SQL y mantiene visible la sección
      };

      const res = await api.put("/configuracion/ofertas", payload);

      Swal.fire({
        icon: "success",
        title: "Configuración actualizada",
        text:
          res.data.message ||
          "Las ofertas y más vendidos se actualizaron correctamente.",
        confirmButtonColor: "#A0522D",
      });

      setConfig((prev) => ({
        ...prev,
        ...payload,
      }));
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error al guardar",
        text:
          err.response?.data?.message ||
          "No se pudo actualizar la configuración.",
        confirmButtonColor: "#A0522D",
      });
    } finally {
      setGuardando(false);
    }
  };

  // 🎨 Estilos de los selects
  const customStyles = {
    control: (base) => ({
      ...base,
      borderColor: "#DEDEDE",
      borderRadius: "8px",
      boxShadow: "none",
      "&:hover": { borderColor: "#A0522D" },
    }),
    multiValue: (styles) => ({
      ...styles,
      backgroundColor: "#E3D9C3",
      color: "#3B3B3B",
    }),
    multiValueLabel: (styles) => ({
      ...styles,
      color: "#3B3B3B",
    }),
    multiValueRemove: (styles) => ({
      ...styles,
      color: "#A0522D",
      ":hover": {
        backgroundColor: "#A0522D",
        color: "white",
      },
    }),
  };

  return (
    <div className="bg-white border border-[#DEDEDE] rounded-2xl p-5 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 text-[#3B3B3B]">
        Ofertas y Más Vendidos
      </h2>

      {/* 🛍️ Productos en oferta */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-1 text-[#3B3B3B]">
          Productos en oferta
        </label>
        <Select
          isMulti
          name="ofertas_visibles"
          options={productos}
          value={productos.filter((p) =>
            formData.ofertas_visibles.includes(p.value)
          )}
          onChange={handleSelectOfertas}
          styles={customStyles}
          placeholder="Selecciona productos en oferta..."
          className="text-sm"
        />
      </div>

      <hr className="my-4 border-[#E3D9C3]" />

      {/* 🏆 Más vendidos */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-1 text-[#3B3B3B]">
          Selección manual de más vendidos
        </label>
        <Select
          isMulti
          name="mas_vendidos_manual"
          options={productos}
          value={productos.filter((p) =>
            formData.mas_vendidos_manual.includes(p.value)
          )}
          onChange={handleSelectMasVendidos}
          styles={customStyles}
          placeholder="Selecciona productos destacados..."
          className="text-sm"
        />
      </div>

      {/* Botón guardar */}
      <div className="text-right">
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

export default OfertasYMasVendidos;



