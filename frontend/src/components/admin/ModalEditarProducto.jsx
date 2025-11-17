import React, { useState, useRef, useEffect } from "react";
import { X, Star, ImagePlus } from "lucide-react";
import api from "../../api/axiosClient";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const ModalEditarProducto = ({ producto, onClose, onUpdate }) => {
  const modalRef = useRef(null);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    sku: "",
    tallas: [],
    precio_venta: "",
    precio_oferta: "",
    categoria_id: "",
    en_oferta: false,
    estado: false,
    mas_vendido: false,
  });

  const [imagenes, setImagenes] = useState([null, null, null, null]);
  const [preview, setPreview] = useState(["", "", "", ""]);
  const [categorias, setCategorias] = useState([]);
  const [imagenPrincipal, setImagenPrincipal] = useState(0);

  // ⭐ MISMAS TALLAS QUE EN CREAR
  const tallasEstandar = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

  /* ======================
     CARGAR DATOS EXISTENTES
     ====================== */
  useEffect(() => {
    if (producto) {
      setFormData({
        nombre: producto.nombre ?? "",
        descripcion: producto.descripcion ?? "",
        sku: producto.sku ?? "",
        tallas: Array.isArray(producto.talla) ? producto.talla : [],
        precio_venta: producto.precio_venta,
        precio_oferta: producto.precio_oferta,
        categoria_id: producto.categoria_id,
        en_oferta: producto.en_oferta,
        estado: producto.estado,
        mas_vendido: producto.mas_vendido,
      });

      const previews = ["", "", "", ""];

      if (producto.imagen_destacada) previews[0] = producto.imagen_destacada;

      if (producto.galeria?.length > 0) {
        producto.galeria.forEach((img, i) => {
          if (i < 3) previews[i + 1] = img;
        });
      }

      setPreview(previews);
    }
  }, [producto]);

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const res = await api.get("/categorias");
        setCategorias(res.data.data || res.data || []);
      } catch (error) {
        console.error("Error al cargar categorías:", error);
      }
    };
    fetchCategorias();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!isAlertOpen && modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isAlertOpen, onClose]);

  /* ======================
        HANDLERS
     ====================== */

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const toggleTalla = (talla) => {
    setFormData({
      ...formData,
      tallas: formData.tallas.includes(talla)
        ? formData.tallas.filter((t) => t !== talla)
        : [...formData.tallas, talla],
    });
  };

  const handleImageUpload = (index, file) => {
    if (file && file.size > 2 * 1024 * 1024) {
      Swal.fire({
        icon: "warning",
        title: "Imagen demasiado grande",
        text: "Máximo 2 MB",
        confirmButtonColor: "#A0522D",
      });
      return;
    }

    const newImgs = [...imagenes];
    newImgs[index] = file;
    setImagenes(newImgs);

    const newPreview = [...preview];
    newPreview[index] = URL.createObjectURL(file);
    setPreview(newPreview);
  };

  const handleRemoveImage = (index) => {
    const newImgs = [...imagenes];
    newImgs[index] = null;
    setImagenes(newImgs);

    const newPreview = [...preview];
    newPreview[index] = "";
    setPreview(newPreview);
  };

  /* ======================
        GUARDAR (PUT)
     ====================== */
  const handleSave = async () => {
    try {
      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (["en_oferta", "estado", "mas_vendido"].includes(key)) {
          data.append(key, value ? 1 : 0);
        } else if (key !== "tallas") {
          data.append(key, value);
        }
      });

      data.append("talla", JSON.stringify(formData.tallas));

      if (imagenes[0]) data.append("imagen_destacada", imagenes[0]);

      imagenes.forEach((img, i) => {
        if (i > 0 && img) data.append("galeria[]", img);
      });

      await api.post(`/productos/${producto.id}?_method=PUT`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      Swal.fire({
        icon: "success",
        title: "Producto actualizado",
        confirmButtonColor: "#A0522D",
      });

      onUpdate();
      onClose();

    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Ups...",
        text: error.response?.data?.message || "Error al actualizar el producto",
        confirmButtonColor: "#A0522D",
      });
    }
  };

  /* ======================
           UI
     ====================== */
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
      <div
        ref={modalRef}
        className="bg-[#FBF8F5] rounded-xl shadow-lg w-full max-w-5xl relative max-h-[90vh] overflow-hidden"
      >
        <div className="overflow-y-auto max-h-[85vh] p-6 md:p-10">

          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>

          <h2 className="text-xl font-semibold mb-6">Editar Producto</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* IZQUIERDA */}
            <div className="border rounded-lg bg-white p-4 space-y-4">

              <div>
                <label className="block text-sm">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2"
                />
              </div>

              <div>
                <label className="block text-sm">Descripción</label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 h-20"
                />
              </div>

              <div>
                <label className="block text-sm">SKU</label>
                <input
                  type="text"
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2"
                />
              </div>

              {/* TALLAS */}
              <div>
                <label className="block text-sm mb-1">Tallas disponibles</label>

                <div className="flex flex-wrap gap-2 mb-2">
                  {tallasEstandar.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleTalla(t)}
                      className={`px-3 py-1 text-sm rounded-md border ${
                        formData.tallas.includes(t)
                          ? "bg-[#A0522D] text-white border-[#A0522D]"
                          : "border-[#E3D9C3] text-[#3B3B3B]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* PRECIOS */}
              <div>
                <label className="block text-sm">Precio venta</label>
                <input
                  type="number"
                  name="precio_venta"
                  value={formData.precio_venta}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2"
                />
              </div>

              <div>
                <label className="block text-sm">Precio oferta</label>
                <input
                  type="number"
                  name="precio_oferta"
                  value={formData.precio_oferta}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2"
                />
              </div>

              {/* SWITCHES */}
              <div className="mt-2">
                <label className="block text-sm">En oferta</label>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, en_oferta: !formData.en_oferta })
                  }
                  className={`w-12 h-6 rounded-full relative ${
                    formData.en_oferta ? "bg-[#A0522D]" : "bg-gray-400"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition ${
                      formData.en_oferta ? "translate-x-6" : ""
                    }`}
                  ></span>
                </button>
              </div>

              <div className="mt-2">
                <label className="block text-sm">Visible en catálogo</label>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, estado: !formData.estado })
                  }
                  className={`w-12 h-6 rounded-full relative ${
                    formData.estado ? "bg-[#A0522D]" : "bg-gray-400"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition ${
                      formData.estado ? "translate-x-6" : ""
                    }`}
                  ></span>
                </button>
              </div>

              <div className="mt-2">
                <label className="block text-sm">Más vendido</label>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      mas_vendido: !formData.mas_vendido,
                    })
                  }
                  className={`w-12 h-6 rounded-full relative ${
                    formData.mas_vendido ? "bg-[#A0522D]" : "bg-gray-400"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition ${
                      formData.mas_vendido ? "translate-x-6" : ""
                    }`}
                  ></span>
                </button>
              </div>
            </div>

            {/* DERECHA */}
            <div className="border rounded-lg bg-white p-4 flex flex-col justify-between">

              <div className="grid grid-cols-2 gap-3">
                {preview.map((img, i) => (
                  <div key={i} className="relative">
                    {i === imagenPrincipal && (
                      <Star className="absolute top-2 left-2 text-[#A0522D] fill-[#A0522D]" />
                    )}

                    {img ? (
                      <>
                        <img
                          src={img}
                          alt=""
                          className="object-cover w-full h-28 rounded-lg border"
                          onClick={() => setImagenPrincipal(i)}
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(i)}
                          className="absolute top-1 right-1 bg-white rounded-full p-1 shadow"
                        >
                          <X size={14} className="text-red-500" />
                        </button>
                      </>
                    ) : (
                      <label className="border rounded-lg flex flex-col items-center justify-center h-28 cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <ImagePlus size={28} className="text-gray-400" />
                        <span className="text-xs text-gray-500">
                          Añadir imagen
                        </span>

                        <input
                          type="file"
                          accept="image/*"
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          onChange={(e) => handleImageUpload(i, e.target.files[0])}
                        />
                      </label>
                    )}
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500 text-center mt-3">
                Tamaño máximo por imagen: 2 MB
              </p>

              <div className="flex justify-end gap-3 mt-8">
                <button
                  onClick={onClose}
                  className="px-5 py-2 border rounded-lg hover:bg-gray-100"
                >
                  Cancelar
                </button>

                <button
                  onClick={handleSave}
                  className="px-5 py-2 bg-[#A0522D] text-white rounded-lg hover:bg-[#8c3f21]"
                >
                  Guardar cambios
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ModalEditarProducto;
