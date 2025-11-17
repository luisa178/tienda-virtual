import React from "react";
import { Link } from "react-router-dom";

const PedidoCard = ({ pedido, onClick }) => {
  const buildURL = (path) =>
    path ? `http://localhost:8000/storage/${path}` : "/placeholder.png";

  const imagenes = pedido.detalles?.map((d) =>
    buildURL(d.producto?.imagen_destacada || d.producto?.imagen)
  );

  const estadoClases = {
    pendiente: "bg-yellow-200 text-yellow-800",
    pagado: "bg-green-200 text-green-800",
    enviado: "bg-blue-200 text-blue-800",
    cancelado: "bg-red-200 text-red-800",
  };

  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition cursor-pointer"
    >
      {/* Encabezado */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-semibold bg-gray-100 px-3 py-1 rounded-lg">
          #{pedido.id}
        </span>

        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            estadoClases[pedido.estado] || "bg-gray-200 text-gray-700"
          }`}
        >
          {pedido.estado}
        </span>
      </div>

      {/* Fecha */}
      <p className="text-gray-700 mb-1">
        {new Date(pedido.created_at).toLocaleDateString("es-CO", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })}
      </p>

      {/* Método de pago */}
      <p className="text-gray-700 mb-4 capitalize">{pedido.metodo_pago}</p>

      {/* Imágenes */}
      <div className="flex gap-2 mb-4">
        {imagenes.slice(0, 3).map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Producto"
            className="w-16 h-16 rounded object-cover border"
          />
        ))}

        {imagenes.length > 3 && (
          <span className="text-sm text-gray-600 self-center">
            +{imagenes.length - 3} más
          </span>
        )}
      </div>

      {/* Total */}
      <p className="text-lg font-semibold text-gray-900 mb-4">
        ${new Intl.NumberFormat("es-CO").format(pedido.total || 0)}
      </p>

      {/* Botón VER DETALLES — SOLO VISUAL, SIN NAVEGAR */}
      <Link
        to="#"
        onClick={(e) => e.preventDefault()} // ❌ evita redirección
        className="block w-full text-center border border-[#A0522D] text-[#A0522D] py-2 rounded-lg hover:bg-[#A0522D] hover:text-white transition font-medium"
      >
        VER DETALLES
      </Link>
    </div>
  );
};

export default PedidoCard;
