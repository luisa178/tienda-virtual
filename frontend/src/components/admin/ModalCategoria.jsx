import React, { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import api from "../../api/axiosClient";

const ModalCategoria = ({ categoria, onClose, onSave }) => {
  const modalRef = useRef(null);
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    estado: true,
  });
  const [errores, setErrores] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  // 🔹 Cargar datos si se está editando
  useEffect(() => {
    if (categoria) {
      setFormData({
        nombre: categoria.nombre || "",
        descripcion: categoria.descripcion || "",
        estado: categoria.estado ?? true,
      });
    }
  }, [categoria]);

  // 🔹 Cerrar modal al hacer clic fuera (si no hay alerta abierta)
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isAlertOpen) return;
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isAlertOpen, onClose]);

  // 🔹 Manejar cambios
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({ ...prev, [name]: null }));
  };

  // 🔹 Guardar o actualizar
  const handleSubmit = async () => {
    setErrores({});
    try {
      setIsLoading(true);

      if (!formData.nombre.trim()) {
        return Swal.fire({
          icon: "warning",
          title: "Campo obligatorio",
          text: "El nombre de la categoría es obligatorio.",
          confirmButtonColor: "#A0522D",
        });
      }

      if (categoria) {
        // 🟤 Editar
        await api.put(`/categorias/${categoria.id}`, formData);
        Swal.fire({
          icon: "success",
          title: "Categoría actualizada",
          confirmButtonColor: "#A0522D",
        });
      } else {
        // 🟢 Crear
        await api.post("/categorias", formData);
        Swal.fire({
          icon: "success",
          title: "Categoría creada",
          confirmButtonColor: "#A0522D",
        });
      }

      onSave();
    } catch (error) {
      console.error("Error al guardar categoría:", error);

      let mensaje = "Error al guardar la categoría.";
      if (error.response?.data?.errors) {
        mensaje = Object.values(error.response.data.errors)
          .flat()
          .join("\n");
      }

      setErrores(error.response?.data?.errors || {});
      setIsAlertOpen(true);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: mensaje,
        confirmButtonText: "Entendido",
        confirmButtonColor: "#A0522D",
        allowOutsideClick: false,
      });
      setIsAlertOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
      <div
        ref={modalRef}
        className="bg-[#FBF8F5] rounded-xl shadow-lg w-full max-w-md p-6 relative border border-[#DEDEDE]"
      >
        {/* Cerrar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={22} />
        </button>

        {/* Título */}
        <h2 className="text-lg font-semibold mb-6 text-[#A0522D]">
          {categoria ? "Editar Categoría" : "Nueva Categoría"}
        </h2>

        {/* Nombre */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Nombre
          </label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej. Donas"
            className={`w-full mt-1 border rounded-lg p-2 outline-none focus:ring-1 ${
              errores.nombre
                ? "border-red-500 focus:ring-red-500"
                : "focus:ring-[#A0522D] border-[#DEDEDE]"
            }`}
          />
          {errores.nombre && (
            <p className="text-red-500 text-xs mt-1">{errores.nombre[0]}</p>
          )}
        </div>

        {/* Descripción */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Descripción
          </label>
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Ej. Productos horneados..."
            className={`w-full mt-1 border rounded-lg p-2 h-20 resize-none outline-none focus:ring-1 ${
              errores.descripcion
                ? "border-red-500 focus:ring-red-500"
                : "focus:ring-[#A0522D] border-[#DEDEDE]"
            }`}
          />
        </div>

        {/* Switch */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700">
            Activa en catálogo
          </span>
          <button
            type="button"
            onClick={() =>
              setFormData((prev) => ({ ...prev, estado: !prev.estado }))
            }
            className={`w-12 h-6 rounded-full transition relative ${
              formData.estado ? "bg-[#A0522D]" : "bg-gray-400"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition ${
                formData.estado ? "translate-x-6" : "translate-x-0"
              }`}
            ></span>
          </button>
        </div>

        <p className="text-xs text-gray-500 mb-6">
          Si desactivas esta categoría, los productos asociados no se mostrarán
          en el catálogo.
        </p>

        {/* Botones */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 text-sm"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="px-4 py-2 bg-[#A0522D] text-white rounded-lg hover:bg-[#8c3f21] disabled:opacity-60 text-sm"
          >
            {isLoading
              ? categoria
                ? "Actualizando..."
                : "Guardando..."
              : categoria
              ? "Actualizar"
              : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalCategoria;

