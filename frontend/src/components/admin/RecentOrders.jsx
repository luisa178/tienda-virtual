import React from "react";

const RecentOrders = ({ pedidos }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h3 className="text-lg font-semibold mb-4">Pedidos Recientes</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-gray-600 border-b">
              <th>ID</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {pedidos?.length > 0 ? (
              pedidos.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td>{p.id}</td>
                  <td>{p.cliente}</td>
                  <td>{p.fecha}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        p.estado === "Completado"
                          ? "bg-green-100 text-green-600"
                          : p.estado === "Pendiente"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {p.estado}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-3 text-gray-500">
                  No hay pedidos recientes
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;
