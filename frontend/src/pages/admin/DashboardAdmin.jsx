import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, ShoppingBag, Package, DollarSign } from "lucide-react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

// 🔹 Formatear a pesos colombianos sin decimales
const formatoCOP = (valor) => {
  const num = Number(valor) || 0;
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
};

const DashboardAdmin = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Cargar datos del backend
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/admin/dashboard");

        // ✅ Limpiar valores y asegurar números enteros
        const cleaned = {
          ...response.data,
          total_ventas: parseInt(response.data.total_ventas) || 0,
          ventas_mes: parseInt(response.data.ventas_mes) || 0,
          total_pedidos: parseInt(response.data.total_pedidos) || 0,
          total_productos: parseInt(response.data.total_productos) || 0,
          pedidos_recientes: response.data.pedidos_recientes || [],
          top_productos: response.data.top_productos || [],
          ultimos_vendidos: response.data.ultimos_vendidos || [],
          ventas_semanales: (response.data.ventas_semanales || []).map((v) => ({
            dia: v.dia,
            total: parseInt(v.total) || 0,
          })),
        };

        setData(cleaned);
      } catch (error) {
        console.error("❌ Error cargando datos del dashboard:", error);
        Swal.fire({
          icon: "error",
          title: "Error al cargar datos",
          text: "No se pudieron obtener los datos del dashboard.",
          confirmButtonColor: "#A0522D",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="p-6 bg-[#FBF8F5] min-h-screen flex justify-center items-center text-[#3B3B3B]">
        Cargando información del dashboard...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-6 bg-[#FBF8F5] min-h-screen flex justify-center items-center text-[#A0522D]">
        No hay datos disponibles.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF8F5] p-6 space-y-8">
      {/* 🔹 Cards resumen */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          icon={<DollarSign size={24} />}
          title="Ventas Totales"
          value={formatoCOP(data.total_ventas)}
        />
        <SummaryCard
          icon={<TrendingUp size={24} />}
          title="Ventas del Mes"
          value={formatoCOP(data.ventas_mes)}
        />
        <SummaryCard
          icon={<ShoppingBag size={24} />}
          title="Pedidos"
          value={data.total_pedidos}
        />
        <SummaryCard
          icon={<Package size={24} />}
          title="Productos"
          value={data.total_productos}
        />
      </div>

      {/* 🔹 Gráfico de ventas semanales */}
      <div className="bg-white border border-[#DEDEDE] rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-[#3B3B3B] mb-4">
          Ventas de la última semana
        </h2>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.ventas_semanales}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3D9C3" />
              <XAxis dataKey="dia" tick={{ fill: "#3B3B3B", fontSize: 12 }} />
              <YAxis
                tick={{ fill: "#3B3B3B", fontSize: 12 }}
                tickFormatter={(v) =>
                  new Intl.NumberFormat("es-CO", {
                    minimumFractionDigits: 0,
                  }).format(v)
                }
              />
              <Tooltip formatter={(value) => formatoCOP(Number(value))} />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#A0522D"
                strokeWidth={3}
                dot={{ r: 5, fill: "#A0522D" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 🔹 Sección inferior */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 🧾 Pedidos recientes */}
        <div className="bg-white border border-[#DEDEDE] rounded-xl shadow-sm p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-[#3B3B3B] mb-4">
            Pedidos Recientes
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-[#E3D9C3] text-[#3B3B3B]">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Cliente</th>
                  <th className="p-3 text-right">Total</th>
                  <th className="p-3 text-center">Estado</th>
                  <th className="p-3 text-center">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {data.pedidos_recientes.length > 0 ? (
                  data.pedidos_recientes.map((p) => (
                    <tr
                      key={p.id}
                      className="border-t border-[#DEDEDE] hover:bg-[#FBF8F5] transition"
                    >
                      <td className="p-3">{p.id}</td>
                      <td className="p-3">{p.cliente}</td>
                      <td className="p-3 text-right">
                        {formatoCOP(p.total)}
                      </td>
                      <td className="p-3 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            p.estado === "pagado"
                              ? "bg-green-100 text-green-700"
                              : p.estado === "pendiente"
                              ? "bg-yellow-100 text-yellow-700"
                              : p.estado === "enviado"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {p.estado}
                        </span>
                      </td>
                      <td className="p-3 text-center">{p.fecha}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="p-3 text-center text-gray-500">
                      No hay pedidos recientes
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* 🧁 Productos más vendidos */}
        <div className="space-y-6">
          <div className="bg-white border border-[#DEDEDE] rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-[#3B3B3B] mb-3">
              Top Productos
            </h3>
            {data.top_productos.length > 0 ? (
              <ul className="space-y-2">
                {data.top_productos.map((p, i) => (
                  <li
                    key={i}
                    className="flex justify-between text-sm text-[#3B3B3B]"
                  >
                    <span>{p.nombre}</span>
                    <span className="font-semibold text-[#A0522D]">
                      {p.total_vendido}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">Sin registros</p>
            )}
          </div>

          {/* Últimos vendidos */}
          <div className="bg-white border border-[#DEDEDE] rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-[#3B3B3B] mb-3">
              Últimos Vendidos
            </h3>
            {data.ultimos_vendidos.length > 0 ? (
              <ul className="space-y-2">
                {data.ultimos_vendidos.map((v, i) => (
                  <li
                    key={i}
                    className="flex justify-between text-sm text-[#3B3B3B]"
                  >
                    <span>{v.producto}</span>
                    <span className="text-[#A0522D]">{v.fecha}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">Sin registros</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 🔹 Card reutilizable
const SummaryCard = ({ icon, title, value }) => (
  <div className="bg-white border border-[#DEDEDE] rounded-xl shadow-sm p-5 flex flex-col items-center text-center">
    <div className="text-[#A0522D] mb-2">{icon}</div>
    <p className="text-sm text-[#3B3B3B]">{title}</p>
    <h2 className="text-xl font-bold text-[#A0522D] mt-1">{value}</h2>
  </div>
);

export default DashboardAdmin;


