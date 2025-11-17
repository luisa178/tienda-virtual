import React from "react";
import { Pencil, Trash2 } from "lucide-react";
import api from "../../api/axios";

const ProductosTable = ({ productos, onRefresh }) => {
  const eliminarProducto = async (id) => {
    if (!confirm("¿Deseas eliminar este producto?")) return;
    try {
      await api.delete(`/productos/${id}`);
      onRefresh();
    } catch (err) {
      console.error("❌ Error eliminando producto:", err);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mt-4 overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="text-gray-600 border-b">
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.length > 0 ? (
            productos.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td>
                  <img
                    src={p.imagen_url || "/placeholder.png"}
                    alt={p.nombre}
                    className="w-10 h-10 rounded object-cover"
                  />
                </td>
                <td>{p.nombre}</td>
                <td>{p.categoria?.nombre || "Sin categoría"}</td>
                <td>${parseFloat(p.precio).toLocaleString()}</td>
                <td className="flex items-center gap-3">
                  <button className="text-sarga-gold hover:opacity-80">
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => eliminarProducto(p.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-3 text-gray-500">
                No hay productos disponibles
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductosTable;
