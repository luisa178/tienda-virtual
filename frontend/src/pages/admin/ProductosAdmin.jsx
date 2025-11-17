import React, { useState, useEffect, useRef } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Pause,
  Play,
  ChevronDown,
  RotateCw,
} from "lucide-react";
import ModalProducto from "../../components/admin/ModalProducto";
import ModalEditarProducto from "../../components/admin/ModalEditarProducto";
import api from "../../api/axiosClient";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

/* 🔸 Formato pesos colombianos sin decimales */
const formatoCOP = (valor) => {
  const num = Number(valor) || 0;
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
};

/* 🔸 SelectCustom */
const SelectCustom = ({ label, options, value, onChange, width = "w-56" }) => {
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
      {label && <label className="block text-sm text-[#3B3B3B] mb-1">{label}</label>}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full border border-[#A0522D] rounded-lg px-3 py-2 bg-[#FBF8F5] text-[#4B3C2E] hover:border-[#8C3F21] focus:outline-none transition-colors duration-200 h-[42px]"
      >
        <span>{selectedOption ? selectedOption.label : "Seleccionar..."}</span>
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

const ProductosAdmin = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("");
  const [orden, setOrden] = useState("recientes");
  const [paginaActual, setPaginaActual] = useState(1);
  const [ultimaPagina, setUltimaPagina] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [showModalEditar, setShowModalEditar] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategorias();
  }, []);

  useEffect(() => {
    fetchProductos();
  }, [busqueda, categoria, orden, paginaActual]);

  const fetchCategorias = async () => {
    try {
      const res = await api.get("/categorias");
      setCategorias(res.data.data || res.data || []);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
    }
  };

  const fetchProductos = async () => {
    try {
      setLoading(true);
      const params = {
        search: busqueda,
        categoria_id: categoria,
        orden: orden,
        page: paginaActual,
      };

      const res = await api.get("/productos", { params });
      const productosData = res.data.data ?? res.data ?? [];

      // ✅ Asegurar que precios sean numéricos
      const productosLimpios = productosData.map((p) => ({
        ...p,
        precio_venta: parseInt(p.precio_venta) || 0,
        precio_oferta: parseInt(p.precio_oferta) || 0,
      }));

      setProductos(productosLimpios);
      setUltimaPagina(res.data.last_page ?? 1);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    } finally {
      setLoading(false);
    }
  };

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoria("");
    setOrden("recientes");
    setPaginaActual(1);
  };

  const eliminarProducto = async (id) => {
    if (!window.confirm("¿Deseas eliminar este producto?")) return;
    try {
      await api.delete(`/productos/${id}`);
      fetchProductos();
      Swal.fire({
        icon: "success",
        title: "Producto eliminado",
        text: "El producto fue eliminado correctamente.",
        confirmButtonColor: "#A0522D",
      });
    } catch (error) {
      console.error("Error al eliminar producto:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo eliminar el producto.",
        confirmButtonColor: "#A0522D",
      });
    }
  };

  const cambiarEstado = async (id, estadoActual) => {
    try {
      await api.put(`/productos/${id}/estado`, { estado: !estadoActual });
      fetchProductos();
      Swal.fire({
        icon: "success",
        title: estadoActual ? "Producto ocultado" : "Producto activado",
        text: estadoActual
          ? "Este producto ya no será visible en el catálogo."
          : "El producto ahora está visible en el catálogo.",
        confirmButtonColor: "#A0522D",
      });
    } catch (error) {
      console.error("Error al cambiar visibilidad:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo actualizar el estado del producto.",
        confirmButtonColor: "#A0522D",
      });
    }
  };

  return (
    <div className="p-6 bg-[#FBF8F5] min-h-screen relative">
      {/* 🔹 Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#3B3B3B]">Productos</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#A0522D] text-white px-4 py-2 rounded-lg shadow-sm hover:bg-[#8C3F21] transition"
        >
          <Plus size={18} /> Añadir Producto
        </button>
      </div>

      {/* 🔹 Filtros */}
      <div className="flex flex-wrap gap-4 mb-6 items-end">
        {/* Buscador */}
        <div className="flex flex-col w-56">
          <label className="text-sm text-[#3B3B3B] mb-1">Buscar</label>
          <div className="flex items-center border border-[#A0522D] bg-[#FBF8F5] rounded-lg px-3 shadow-sm h-[42px]">
            <Search className="text-[#A0522D] mr-2" size={16} />
            <input
              type="text"
              placeholder="Buscar producto..."
              className="outline-none text-sm bg-transparent w-full text-[#3B3B3B] placeholder:text-[#6B5C4A]"
              value={busqueda}
              onChange={(e) => {
                setPaginaActual(1);
                setBusqueda(e.target.value);
              }}
            />
          </div>
        </div>

        {/* Categoría */}
        <SelectCustom
          label="Categoría"
          options={[
            { value: "", label: "Todas" },
            ...categorias.map((cat) => ({
              value: cat.id,
              label: cat.nombre,
            })),
          ]}
          value={categoria}
          onChange={(val) => {
            setPaginaActual(1);
            setCategoria(val);
          }}
          width="w-56"
        />

        {/* Orden */}
        <SelectCustom
          label="Ordenar por"
          options={[
            { value: "recientes", label: "Más recientes" },
            { value: "nombre_asc", label: "Nombre A–Z" },
            { value: "nombre_desc", label: "Nombre Z–A" },
            { value: "precio_asc", label: "Precio menor a mayor" },
            { value: "precio_desc", label: "Precio mayor a menor" },
          ]}
          value={orden}
          onChange={(val) => {
            setPaginaActual(1);
            setOrden(val);
          }}
          width="w-56"
        />

        {/* Limpiar filtros */}
        <div className="flex flex-col">
          <label className="text-sm text-transparent mb-1 select-none">.</label>
          <button
            onClick={limpiarFiltros}
            className="flex items-center gap-2 border border-[#A0522D] text-[#A0522D] px-3 py-2 rounded-lg hover:bg-[#E3D9C3] transition"
          >
            <RotateCw size={16} /> Limpiar
          </button>
        </div>
      </div>

      {/* 🔹 Tabla */}
      <div className="bg-white border border-[#DEDEDE] rounded-2xl shadow-sm overflow-x-auto">
        {loading ? (
          <p className="p-6 text-center text-gray-500">Cargando productos...</p>
        ) : productos.length > 0 ? (
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#E3D9C3] text-[#3B3B3B]">
              <tr>
                <th className="p-3">Imagen</th>
                <th className="p-3">Nombre</th>
                <th className="p-3">Categoría</th>
                <th className="p-3 text-right">Precio</th>
                <th className="p-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr
                  key={p.id}
                  className="border-t border-[#DEDEDE] hover:bg-[#FBF8F5] transition"
                >
                  <td className="p-3">
                    <img
                      src={p.imagen_destacada}
                      alt={p.nombre}
                      className="w-12 h-12 rounded-lg object-cover border border-[#DEDEDE]"
                    />
                  </td>
                  <td className="p-3 font-medium text-[#3B3B3B]">{p.nombre}</td>
                  <td className="p-3">{p.categoria?.nombre || "Sin categoría"}</td>
                  <td className="p-3 text-right font-semibold text-[#3B3B3B]">
                    {formatoCOP(p.precio_venta)}
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex justify-center gap-4">
                      <button
                        title="Editar producto"
                        onClick={() => {
                          setProductoSeleccionado(p);
                          setShowModalEditar(true);
                        }}
                        className="text-[#A0522D] hover:text-[#8C3F21]"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        title={p.estado ? "Ocultar producto" : "Mostrar producto"}
                        onClick={() => cambiarEstado(p.id, p.estado)}
                        className={`${
                          p.estado
                            ? "text-[#A0522D] hover:text-[#8C3F21]"
                            : "text-gray-400 hover:text-gray-500"
                        }`}
                      >
                        {p.estado ? <Pause size={18} /> : <Play size={18} />}
                      </button>
                      <button
                        title="Eliminar producto"
                        onClick={() => eliminarProducto(p.id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="p-6 text-center text-gray-500">
            No hay productos disponibles.
          </p>
        )}
      </div>

      {/* 🔹 Paginación */}
      {ultimaPagina > 1 && (
        <div className="flex justify-center items-center gap-3 mt-4">
          <button
            disabled={paginaActual === 1}
            onClick={() => setPaginaActual((p) => p - 1)}
            className={`px-3 py-1 rounded-md border ${
              paginaActual === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-[#E3D9C3] text-[#3B3B3B] hover:bg-[#A0522D] hover:text-white"
            }`}
          >
            Anterior
          </button>
          <span className="text-sm text-[#3B3B3B]">
            Página {paginaActual} de {ultimaPagina}
          </span>
          <button
            disabled={paginaActual === ultimaPagina}
            onClick={() => setPaginaActual((p) => p + 1)}
            className={`px-3 py-1 rounded-md border ${
              paginaActual === ultimaPagina
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-[#E3D9C3] text-[#3B3B3B] hover:bg-[#A0522D] hover:text-white"
            }`}
          >
            Siguiente
          </button>
        </div>
      )}

      {/* 🔹 Modales */}
      {showModal && (
        <ModalProducto
          onClose={() => setShowModal(false)}
          onSave={() => {
            fetchProductos();
            setShowModal(false);
          }}
        />
      )}
      {showModalEditar && (
        <ModalEditarProducto
          producto={productoSeleccionado}
          onClose={() => setShowModalEditar(false)}
          onUpdate={() => {
            fetchProductos();
            setShowModalEditar(false);
          }}
        />
      )}
    </div>
  );
};

export default ProductosAdmin;
