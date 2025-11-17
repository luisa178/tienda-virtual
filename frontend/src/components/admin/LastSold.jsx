import React from "react";

const LastSold = ({ vendidos }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h3 className="text-lg font-semibold mb-4">Últimos Vendidos</h3>
      {vendidos?.length > 0 ? (
        <ul className="space-y-3">
          {vendidos.map((v, i) => (
            <li key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={v.imagen || "/placeholder.png"}
                  alt={v.nombre}
                  className="w-10 h-10 rounded-md object-cover"
                />
                <span className="text-sm">{v.nombre}</span>
              </div>
              <span className="text-gray-500 text-sm">{v.cantidad} uds</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 text-sm text-center">
          No hay productos vendidos recientemente
        </p>
      )}
    </div>
  );
};

export default LastSold;
