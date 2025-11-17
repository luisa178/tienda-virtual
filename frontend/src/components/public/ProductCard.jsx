import React, { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { Link } from "react-router-dom";

const formatoCOP = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(valor || 0);

const ProductCard = ({ producto, onAdd }) => {
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  // Imagen desde backend o placeholder
  const imagen = producto.imagen_destacada || "/placeholder-product.jpg";

  const aumentar = () => setCantidad((prev) => Math.min(prev + 1, 99));
  const disminuir = () => setCantidad((prev) => Math.max(prev - 1, 1));

  const handleAdd = () => {
    if (onAdd) onAdd({ ...producto, cantidad });
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  return (
    <div className="bg-white border border-[#DEDEDE] rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-300">
      {/* Imagen enlazada al detalle */}
      <Link to={`/producto/${producto.id}`}>
        <img
          src={imagen}
          alt={producto.nombre}
          className="w-full h-64 object-cover cursor-pointer"
        />
      </Link>

      <div className="p-4 flex flex-col">
        {/* Nombre enlazado al detalle */}
        <h3 className="text-[#3B3B3B] font-medium mb-1 line-clamp-1 hover:underline">
          <Link to={`/producto/${producto.id}`}>{producto.nombre}</Link>
        </h3>

        <p className="text-[#A0522D] font-bold mb-3">
          {formatoCOP(producto.precio_venta)}
        </p>

        {/* Control de cantidad */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <button
            onClick={disminuir}
            className="bg-[#E3D9C3] text-[#A0522D] text-lg font-semibold w-8 h-8 rounded-l-md flex items-center justify-center hover:bg-[#D4C9A5] transition"
          >
            −
          </button>

          <div className="w-10 h-8 bg-white border-t border-b border-[#E3D9C3] flex items-center justify-center text-[#3B3B3B] font-medium select-none">
            {cantidad}
          </div>

          <button
            onClick={aumentar}
            className="bg-[#E3D9C3] text-[#A0522D] text-lg font-semibold w-8 h-8 rounded-r-md flex items-center justify-center hover:bg-[#D4C9A5] transition"
          >
            +
          </button>
        </div>

        {/* Botón Añadir al carrito con tonos tierra */}
        <button
          onClick={handleAdd}
          disabled={agregado}
          className={`flex items-center justify-center gap-2 text-sm font-medium py-2 rounded-lg transition-all duration-300 ${
            agregado
              ? "bg-[#D4A017] text-white cursor-default"
              : "bg-[#A0522D] text-white hover:bg-[#8C3F21]"
          }`}
        >
          {agregado ? (
            <>
              <Check size={16} />
              Agregado al carrito
            </>
          ) : (
            <>
              <ShoppingCart size={16} />
              Añadir al carrito
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;






