import React, { useState, useEffect } from "react";
import api from "../../api/axiosClient";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const ContactoForm = ({ config, setConfig }) => {
  const [formData, setFormData] = useState({
    telefono_contacto: "",
    correo_contacto: "",
    instagram_url: "",
    tiktok_url: "",
    mensaje_whatsapp: "",
  });

  const [guardando, setGuardando] = useState(false);

  // ✅ Cargar datos iniciales cuando cambie config
  useEffect(() => {
    if (config) {
      setFormData({
        telefono_contacto: config.telefono_contacto || "",
        correo_contacto: config.correo_contacto || "",
        instagram_url: config.instagram_url || "",
        tiktok_url: config.tiktok_url || "",
        mensaje_whatsapp: config.mensaje_whatsapp || "",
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
    // ✅ Validar número de teléfono
    const regexTelefono = /^[+\d\s-]{7,20}$/;
    if (!regexTelefono.test(formData.telefono_contacto.trim())) {
      Swal.fire({
        icon: "warning",
        title: "Teléfono no válido",
        text: "Por favor ingresa un número de contacto válido (+57 300 000 0000).",
        confirmButtonColor: "#A0522D",
      });
      return;
    }

    // ✅ Validar URLs de redes sociales
    if (
      formData.instagram_url &&
      !formData.instagram_url.startsWith("https://")
    ) {
      Swal.fire({
        icon: "warning",
        title: "URL de Instagram no válida",
        text: "Debe comenzar con https://",
        confirmButtonColor: "#A0522D",
      });
      return;
    }

    if (formData.tiktok_url && !formData.tiktok_url.startsWith("https://")) {
      Swal.fire({
        icon: "warning",
        title: "URL de TikTok no válida",
        text: "Debe comenzar con https://",
        confirmButtonColor: "#A0522D",
      });
      return;
    }

    try {
      setGuardando(true);

      // ✅ PUT correcto
      const res = await api.put("/configuracion/contacto", formData);

      Swal.fire({
        icon: "success",
        title: "Información actualizada",
        text:
          res.data.message ||
          "Los datos de contacto se guardaron correctamente.",
        confirmButtonColor: "#A0522D",
      });

      // ✅ Actualiza el estado global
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
        Información de Contacto
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Teléfono */}
        <div>
          <label className="block text-sm font-medium mb-1 text-[#3B3B3B]">
            Teléfono de contacto
          </label>
          <input
            type="text"
            name="telefono_contacto"
            value={formData.telefono_contacto}
            onChange={handleChange}
            placeholder="+57 300 000 0000"
            className="w-full border border-[#DEDEDE] rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#E3D9C3]"
          />
        </div>

        {/* Correo */}
        <div>
          <label className="block text-sm font-medium mb-1 text-[#3B3B3B]">
            Correo de contacto
          </label>
          <input
            type="email"
            name="correo_contacto"
            value={formData.correo_contacto}
            onChange={handleChange}
            placeholder="ejemplo@correo.com"
            className="w-full border border-[#DEDEDE] rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#E3D9C3]"
          />
        </div>

        {/* Instagram */}
        <div>
          <label className="block text-sm font-medium mb-1 text-[#3B3B3B]">
            Instagram (URL)
          </label>
          <input
            type="text"
            name="instagram_url"
            value={formData.instagram_url}
            onChange={handleChange}
            placeholder="https://instagram.com/tu_tienda"
            className="w-full border border-[#DEDEDE] rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#E3D9C3]"
          />
        </div>

        {/* TikTok */}
        <div>
          <label className="block text-sm font-medium mb-1 text-[#3B3B3B]">
            TikTok (URL)
          </label>
          <input
            type="text"
            name="tiktok_url"
            value={formData.tiktok_url}
            onChange={handleChange}
            placeholder="https://tiktok.com/@tu_tienda"
            className="w-full border border-[#DEDEDE] rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#E3D9C3]"
          />
        </div>

        {/* Mensaje WhatsApp */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1 text-[#3B3B3B]">
            Mensaje de WhatsApp
          </label>
          <textarea
            name="mensaje_whatsapp"
            value={formData.mensaje_whatsapp}
            onChange={handleChange}
            rows={3}
            placeholder="Ejemplo: Hola 👋, quiero confirmar mi pedido 🧁"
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

export default ContactoForm;

