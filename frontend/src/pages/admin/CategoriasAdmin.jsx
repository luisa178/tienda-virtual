import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Pause,
  Play,
  ChevronDown,
  XCircle,
  Search,
} from "lucide-react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import api from "../../api/axiosClient";
import ModalCategoria from "../../components/admin/ModalCategoria";

const CategoriasAdmin = () => {
  const [categorias, setCategorias] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [orden, setOrden] = useState("asc");

  // 🔹 Cargar categorías
  useEffect(() => {
    fetchCategorias();
  }, [pagina, orden]);

  const fetchCategorias = async () => {
    try {
      setLoading(true);
      const res = await api.get("/categorias", {
        params: {
          search: busqueda,
          page: pagina,
          sort_by: "nombre",
          sort_dir: orden,
        },
      });

      setCategorias(res.data.data);
      setTotalPaginas(res.data.last_page);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Cambiar estado (activar/desactivar)
  const cambiarEstado = async (categoria) => {
    try {
      await api.put(`/categorias/${categoria.id}/estado`, {
        estado: !categoria.estado,
      });

      setCategorias((prev) =>
        prev.map((c) =>
          c.id === categoria.id ? { ...c, estado: !c.estado } : c
        )
      );

      Swal.fire({
        icon: "success",
        title: "Estado actualizado",
        text: `La categoría ahora está ${
          categoria.estado ? "inactiva" : "activa"
        }.`,
        confirmButtonColor: "#A0522D",
      });
    } catch (error) {
      console.error("Error al cambiar estado:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo actualizar el estado.",
        confirmButtonColor: "#A0522D",
      });
    }
  };

  // 🔹 Eliminar categoría
  const eliminarCategoria = async (id) => {
    const confirm = await Swal.fire({
      title: "¿Eliminar categoría?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#A0522D",
      cancelButtonColor: "#aaa",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!confirm.isConfirmed) return;

    try {
      await api.delete(`/categorias/${id}`);
      fetchCategorias();

      Swal.fire({
        icon: "success",
        title: "Eliminada",
        text: "La categoría fue eliminada correctamente.",
        confirmButtonColor: "#A0522D",
      });
    } catch (error) {
      console.error("Error al eliminar categoría:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo eliminar la categoría.",
        confirmButtonColor: "#A0522D",
      });
    }
  };

  // 🔹 Limpiar filtros
  const limpiarFiltros = () => {
    setBusqueda("");
    setOrden("asc");
    setPagina(1);
    fetchCategorias();
  };

  return (
    <div className="p-6 bg-[#FBF8F5] min-h-screen relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#3B3B3B]">Categorías</h1>
        <button
          onClick={() => {
            setCategoriaSeleccionada(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 bg-[#A0522D] text-white px-4 py-2 rounded-lg shadow-sm hover:bg-[#8C3F21] transition"
        >
          <Plus size={18} /> Nueva Categoría
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-4 mb-6 items-end">
        {/* Buscador */}
        <div className="flex flex-col w-56">
          <label className="text-sm text-[#3B3B3B] mb-1">Buscar</label>
          <div className="flex items-center border border-[#A0522D] bg-[#FBF8F5] rounded-lg px-3 shadow-sm h-[42px]">
            <Search className="text-[#A0522D] mr-2" size={16} />
            <input
              type="text"
              placeholder="Buscar categoría..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchCategorias()}
              className="outline-none text-sm bg-transparent w-full text-[#3B3B3B] placeholder:text-[#6B5C4A]"
            />
          </div>
        </div>

        {/* Selector de orden */}
        <div className="flex flex-col w-56 relative">
          <label className="text-sm text-[#3B3B3B] mb-1">Orden</label>
          <select
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
            className="appearance-none w-full border border-[#A0522D] bg-[#FBF8F5] rounded-lg px-3 pr-8 shadow-sm text-[#4B3C2E] hover:border-[#8C3F21] focus:outline-none h-[42px]"
            style={{
              WebkitAppearance: "none",
              MozAppearance: "none",
            }}
          >
            <option value="asc">Ordenar A → Z</option>
            <option value="desc">Ordenar Z → A</option>
          </select>
          <ChevronDown
            size={18}
            className="absolute right-3 top-[38px] text-[#A0522D] pointer-events-none"
          />
        </div>

        {/* Botón limpiar filtros */}
        <div className="flex flex-col">
          <label className="text-sm text-transparent mb-1 select-none">.</label>
          <button
            onClick={limpiarFiltros}
            className="flex items-center gap-2 border border-[#A0522D] text-[#A0522D] bg-white hover:bg-[#E3D9C3] px-4 py-2 rounded-lg shadow-sm transition-colors duration-200 h-[42px]"
          >
            <XCircle size={16} />
            <span className="text-sm font-medium">Limpiar</span>
          </button>
        </div>
      </div>

      {/* Tabla */}
      <div className="bg-white border border-[#DEDEDE] rounded-2xl shadow-sm overflow-x-auto">
        {loading ? (
          <p className="p-6 text-center text-gray-500">Cargando categorías...</p>
        ) : categorias.length > 0 ? (
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#E3D9C3] text-[#3B3B3B]">
              <tr>
                <th className="p-3">Categoría</th>
                <th className="p-3">Descripción</th>
                <th className="p-3 text-center">Estado</th>
                <th className="p-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categorias.map((cat) => (
                <tr
                  key={cat.id}
                  className="border-t border-[#DEDEDE] hover:bg-[#FBF8F5] transition"
                >
                  <td className="p-3 font-medium text-[#3B3B3B]">
                    {cat.nombre}
                  </td>
                  <td className="p-3 text-gray-600 truncate max-w-xs">
                    {cat.descripcion || "Sin descripción"}
                  </td>
                  <td className="p-3 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        cat.estado
                          ? "bg-[#B7D7A8] text-[#2E5A1C]"
                          : "bg-[#E6B8AF] text-[#7A1F1F]"
                      }`}
                    >
                      {cat.estado ? "Activa" : "Inactiva"}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex justify-center gap-4">
                      {/* Editar */}
                      <button
                        onClick={() => {
                          setCategoriaSeleccionada(cat);
                          setShowModal(true);
                        }}
                        className="text-[#A0522D] hover:text-[#8C3F21]"
                        title="Editar categoría"
                      >
                        <Edit size={18} />
                      </button>

                      {/* Activar/Desactivar */}
                      <button
                        onClick={() => cambiarEstado(cat)}
                        className="text-[#A0522D] hover:text-[#8C3F21]"
                        title={
                          cat.estado
                            ? "Desactivar categoría"
                            : "Activar categoría"
                        }
                      >
                        {cat.estado ? <Pause size={18} /> : <Play size={18} />}
                      </button>

                      {/* Eliminar */}
                      <button
                        onClick={() => eliminarCategoria(cat.id)}
                        className="text-red-500 hover:text-red-600"
                        title="Eliminar categoría"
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
            No hay categorías disponibles.
          </p>
        )}
      </div>

      {/* 🔹 Paginación */}
      <div className="flex justify-center items-center gap-3 mt-4">
        <button
          onClick={() => setPagina((prev) => Math.max(prev - 1, 1))}
          disabled={pagina === 1}
          className={`px-3 py-1 rounded-md border ${
            pagina === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-[#E3D9C3] text-[#3B3B3B] hover:bg-[#A0522D] hover:text-white"
          }`}
        >
          Anterior
        </button>
        <span className="text-sm text-[#3B3B3B]">
          Página {pagina} de {totalPaginas}
        </span>
        <button
          onClick={() =>
            setPagina((prev) => Math.min(prev + 1, totalPaginas))
          }
          disabled={pagina === totalPaginas}
          className={`px-3 py-1 rounded-md border ${
            pagina === totalPaginas
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-[#E3D9C3] text-[#3B3B3B] hover:bg-[#A0522D] hover:text-white"
          }`}
        >
          Siguiente
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <ModalCategoria
          categoria={categoriaSeleccionada}
          onClose={() => setShowModal(false)}
          onSave={() => {
            fetchCategorias();
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
};

export default CategoriasAdmin;
