import React from "react";

const TopProducts = ({ productos }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h3 className="text-lg font-semibold mb-4">Top Productos</h3>
      {productos?.length > 0 ? (
        <ul className="space-y-3">
          {productos.map((p, i) => (
            <li key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={p.imagen || "/placeholder.png"}
                  alt={p.nombre}
                  className="w-10 h-10 rounded-md object-cover"
                />
                <span className="text-sm">{p.nombre}</span>
              </div>
              <span className="text-sarga-gold font-medium">{p.ventas}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 text-sm text-center">
          No hay productos destacados
        </p>
      )}
    </div>
  );
};

export default TopProducts;
