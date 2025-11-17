import React, { useState, useRef, useEffect } from "react";
import { X, Star, ImagePlus, ChevronDown, Check } from "lucide-react";
import api from "../../api/axiosClient";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

/* Selector personalizado */
const SelectCustom = ({ label, options, value, onChange, width = "w-full" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className={`relative ${width}`} ref={ref}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full border border-[#A0522D] rounded-lg px-3 py-2 bg-[#FBF8F5] text-[#4B3C2E] focus:ring-2 focus:ring-[#A0522D] outline-none hover:border-[#8C3F21]"
      >
        <span>
          {selectedOption ? selectedOption.label : "Seleccionar categoría..."}
        </span>
        <ChevronDown
          size={18}
          className={`transition-transform ${
            open ? "rotate-180 text-[#8C3F21]" : "text-[#A0522D]"
          }`}
        />
      </button>

      {open && (
        <ul className="absolute z-10 mt-1 w-full bg-[#FBF8F5] border border-[#A0522D] rounded-lg shadow-lg max-h-52 overflow-auto">
          {options.map((opt) => (
            <li
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`px-3 py-2 cursor-pointer hover:bg-[#E3D9C3] ${
                value === opt.value ? "bg-[#A0522D] text-white" : "text-[#4B3C2E]"
              }`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const ModalProducto = ({ onClose, onSave }) => {
  const modalRef = useRef(null);
  const [categorias, setCategorias] = useState([]);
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
  const [imagenPrincipal, setImagenPrincipal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // ⭐ TALLAS FIJAS, SIN PERSONALIZADAS
  const tallasEstandar = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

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
      if (isAlertOpen) return;
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isAlertOpen, onClose]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const toggleTalla = (talla) => {
    const ya = formData.tallas.includes(talla);
    setFormData({
      ...formData,
      tallas: ya
        ? formData.tallas.filter((t) => t !== talla)
        : [...formData.tallas, talla],
    });
  };

  const handleImageUpload = (index, file) => {
    if (file && file.size > 2 * 1024 * 1024) {
      setIsAlertOpen(true);
      Swal.fire({
        icon: "warning",
        title: "Imagen demasiado grande",
        text: "Cada imagen debe pesar máximo 2 MB.",
        confirmButtonColor: "#A0522D",
      }).then(() => setIsAlertOpen(false));
      return;
    }

    const newImgs = [...imagenes];
    newImgs[index] = file;
    setImagenes(newImgs);
  };

  const handleRemoveImage = (index) => {
    const newImgs = [...imagenes];
    newImgs[index] = null;
    setImagenes(newImgs);
  };

  const handleSave = async () => {
    try {
      setIsLoading(true);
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

      await api.post("/productos", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setIsAlertOpen(true);
      await Swal.fire({
        icon: "success",
        title: "¡Producto guardado!",
        text: "El producto fue creado correctamente.",
        confirmButtonColor: "#A0522D",
      });
      setIsAlertOpen(false);

      onSave(formData);
      onClose();
    } catch (error) {
      console.error("Error al guardar producto:", error);

      let mensaje = "Error al guardar el producto.";
      if (error.response?.data?.errors) {
        mensaje = Object.values(error.response.data.errors).flat().join("\n");
      }

      setIsAlertOpen(true);
      await Swal.fire({
        icon: "error",
        title: "Revisa los datos",
        text: mensaje,
        confirmButtonColor: "#A0522D",
        allowOutsideClick: false,
      });
      setIsAlertOpen(false);

      setIsLoading(false);
    }
  };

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

          <h2 className="text-xl font-semibold mb-6">Nuevo Producto</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* IZQUIERDA */}
            <div className="border border-gray-300 rounded-lg p-4 space-y-4 bg-white">

              <div>
                <label className="block text-sm font-medium">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Ej. Overol cargo unisex"
                  className="w-full mt-1 border rounded-lg p-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Descripción</label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  placeholder="Describe el producto..."
                  className="w-full mt-1 border rounded-lg p-2 h-20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">SKU</label>
                <input
                  type="text"
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  placeholder="Ej. OV1234"
                  className="w-full mt-1 border rounded-lg p-2"
                />
              </div>

              {/* ⭐ TALLAS SIN PERSONALIZAR */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Tallas disponibles
                </label>

                <div className="flex flex-wrap gap-2 mb-2">
                  {tallasEstandar.map((talla) => (
                    <button
                      key={talla}
                      type="button"
                      onClick={() => toggleTalla(talla)}
                      className={`px-3 py-1 text-sm rounded-md border transition ${
                        formData.tallas.includes(talla)
                          ? "bg-[#A0522D] text-white border-[#A0522D]"
                          : "border-[#E3D9C3] text-[#3B3B3B] hover:border-[#A0522D]"
                      }`}
                    >
                      {talla}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Precio Venta</label>
                <input
                  type="text"
                  name="precio_venta"
                  value={formData.precio_venta}
                  onChange={handleChange}
                  placeholder="Ej. $120.000"
                  className="w-full mt-1 border rounded-lg p-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Precio Oferta</label>
                <input
                  type="text"
                  name="precio_oferta"
                  value={formData.precio_oferta}
                  onChange={handleChange}
                  placeholder="Ej. $100.000"
                  className="w-full mt-1 border rounded-lg p-2"
                />
              </div>

              <SelectCustom
                label="Categoría"
                options={[
                  { value: "", label: "Seleccionar" },
                  ...categorias.map((cat) => ({
                    value: cat.id,
                    label: cat.nombre,
                  })),
                ]}
                value={formData.categoria_id}
                onChange={(val) =>
                  setFormData({ ...formData, categoria_id: val })
                }
              />

              {/* SWITCH OFERTA */}
              <div className="mt-4">
                <label className="block text-sm font-medium">
                  En oferta
                  <span className="text-gray-500 block text-xs">
                    (Activa si el producto tiene descuento)
                  </span>
                </label>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        en_oferta: !formData.en_oferta,
                      })
                    }
                    className={`w-12 h-6 rounded-full transition relative ${
                      formData.en_oferta ? "bg-[#A0522D]" : "bg-gray-400"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition ${
                        formData.en_oferta ? "translate-x-6" : "translate-x-0"
                      }`}
                    ></span>
                  </button>
                  <span
                    className={`text-sm font-medium ${
                      formData.en_oferta ? "text-[#A0522D]" : "text-gray-500"
                    }`}
                  >
                    {formData.en_oferta ? "Sí" : "No"}
                  </span>
                </div>
              </div>

              {/* MÁS VENDIDO */}
              <div className="mt-3 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="mas_vendido"
                  name="mas_vendido"
                  checked={formData.mas_vendido}
                  onChange={handleChange}
                  className="w-4 h-4 accent-[#A0522D]"
                />
                <label
                  htmlFor="mas_vendido"
                  className="text-sm font-medium text-[#3B3B3B] flex items-center gap-1"
                >
                  {formData.mas_vendido && (
                    <Check size={16} className="text-[#A0522D]" />
                  )}
                  Marcar como más vendido
                </label>
              </div>
            </div>

            {/* DERECHA */}
            <div className="flex flex-col justify-between bg-white border border-gray-300 rounded-lg p-4">

              <div className="grid grid-cols-2 gap-3">
                {imagenes.map((img, i) => (
                  <div key={i} className="relative">
                    {i === imagenPrincipal && (
                      <Star
                        className="absolute top-2 left-2 text-[#A0522D] fill-[#A0522D]"
                        size={18}
                      />
                    )}

                    {img ? (
                      <>
                        <img
                          src={URL.createObjectURL(img)}
                          alt="preview"
                          className="object-cover w-full h-28 rounded-lg border"
                          onClick={() => setImagenPrincipal(i)}
                        />

                        <button
                          type="button"
                          onClick={() => handleRemoveImage(i)}
                          className="absolute top-1 right-1 bg-white rounded-full p-1 shadow hover:bg-gray-200"
                        >
                          <X size={14} className="text-red-500" />
                        </button>
                      </>
                    ) : (
                      <label className="relative border rounded-lg flex flex-col items-center justify-center h-28 cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <ImagePlus size={28} className="text-gray-400" />
                        <span className="text-xs text-gray-500">
                          Añadir Imagen
                        </span>

                        <input
                          type="file"
                          accept="image/*"
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          onChange={(e) =>
                            handleImageUpload(i, e.target.files[0])
                          }
                        />
                      </label>
                    )}
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500 text-center mt-3">
                Tamaño máximo por imagen: 2 MB
              </p>

              {/* VISIBLE */}
              <div className="mt-6 flex items-center gap-2">
                <label className="block text-sm font-medium mr-2">
                  Visible en catálogo
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      estado: !formData.estado,
                    })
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

              {/* BOTONES */}
              <div className="flex justify-end gap-3 mt-8">
                <button
                  onClick={onClose}
                  disabled={isLoading}
                  className="px-5 py-2 border border-gray-400 rounded-lg hover:bg-gray-100"
                >
                  Cancelar
                </button>

                <button
                  onClick={handleSave}
                  disabled={isLoading}
                  className="px-5 py-2 bg-[#A0522D] text-white rounded-lg hover:bg-[#8c3f21] disabled:opacity-60"
                >
                  {isLoading ? "Guardando..." : "Guardar"}
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalProducto;
