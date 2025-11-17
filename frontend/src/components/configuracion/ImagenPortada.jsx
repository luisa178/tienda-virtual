import React, { useState } from "react";
import api from "../../api/axiosClient"; 
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const ImagenPortada = ({ config, setConfig }) => {
  const [preview, setPreview] = useState(
    config?.banner_inicio
      ? `${import.meta.env.VITE_API_BASE_URL}/storage/${config.banner_inicio}`
      : ""
  );
  const [imagen, setImagen] = useState(null);
  const [subiendo, setSubiendo] = useState(false);

  // ✅ Manejar selección de imagen
  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 4 * 1024 * 1024) {
      Swal.fire({
        icon: "warning",
        title: "Imagen demasiado grande",
        text: "El tamaño máximo permitido es 4 MB.",
        confirmButtonColor: "#A0522D",
      });
      return;
    }

    setImagen(file);
    setPreview(URL.createObjectURL(file));
  };

  // ✅ Subir imagen al backend
  const handleUpload = async () => {
    if (!imagen) return;

    const formData = new FormData();
    formData.append("banner_inicio", imagen);

    try {
      setSubiendo(true);

      // ✅ Ruta correcta del backend
      const res = await api.post("/configuracion/banner", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      Swal.fire({
        icon: "success",
        title: "Portada actualizada",
        text:
          res.data.message ||
          "La imagen de portada se actualizó correctamente.",
        confirmButtonColor: "#A0522D",
      });

      // ✅ Actualizar la configuración global
      setConfig((prev) => ({
        ...prev,
        banner_inicio: res.data.path,
      }));

      setImagen(null);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error al subir imagen",
        text:
          err.response?.data?.message ||
          "Ocurrió un error al actualizar la portada.",
        confirmButtonColor: "#A0522D",
      });
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <div className="bg-white border border-[#DEDEDE] rounded-2xl p-5 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 text-[#3B3B3B]">
        Imagen de Portada
      </h2>

      {preview ? (
        <img
          src={preview}
          alt="Portada principal"
          className="w-full h-48 object-cover rounded-md mb-3 border border-[#DEDEDE]"
        />
      ) : (
        <div className="flex items-center justify-center w-full h-48 border border-dashed border-[#DEDEDE] rounded-md text-gray-400">
          No hay imagen cargada
        </div>
      )}

      <div className="flex flex-col gap-3 mt-3">
        <input
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="text-sm"
        />

        <button
          onClick={handleUpload}
          disabled={!imagen || subiendo}
          className={`w-full py-2 rounded-md font-medium text-white transition-all ${
            subiendo || !imagen
              ? "bg-[#E3D9C3] cursor-not-allowed"
              : "bg-[#A0522D] hover:bg-[#8C3F21]"
          }`}
        >
          {subiendo ? "Subiendo..." : "Guardar Imagen"}
        </button>
      </div>
    </div>
  );
};

export default ImagenPortada;

