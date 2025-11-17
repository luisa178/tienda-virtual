import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import { FileDown, Filter } from "lucide-react";
import SelectCustom from "../../components/admin/SelectCustom";
import DatePickerCustom from "../../components/admin/DatePickerCustom";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import * as XLSX from "xlsx";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

/* 🔸 Formato COP */
const formatoCOP = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(valor) || 0);

/* 🔸 Meses */
const mesesNombres = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

const ReportesAdmin = () => {
  const [reporte, setReporte] = useState(null);
  const [loading, setLoading] = useState(true);
  const [categoria, setCategoria] = useState("");
  const [categorias, setCategorias] = useState([]);
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null);

  /* 🔹 Cargar categorías + datos iniciales */
  useEffect(() => {
    cargarCategorias();
    cargarReportes();
  }, []);

  /* 🔹 Recargar cuando cambian filtros */
  useEffect(() => {
    cargarReportes();
  }, [categoria, fechaSeleccionada]);

  /* 🔹 Cargar categorías */
  const cargarCategorias = async () => {
    try {
      const res = await api.get("/categorias");
      setCategorias([
        { id: "", nombre: "Todas las categorías" },
        ...(res.data.data || []),
      ]);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
    }
  };

  /* 🔹 Cargar reportes con filtros */
  const cargarReportes = async () => {
    try {
      setLoading(true);

      const params = {};

      // Filtro categoría
      if (categoria && categoria !== "") {
        params.categoria_id = categoria;
      }

      // Filtro fecha válida
      if (fechaSeleccionada instanceof Date && !isNaN(fechaSeleccionada)) {
        params.fecha = fechaSeleccionada.toISOString().split("T")[0];
      }

      const res = await api.get("/admin/reportes", { params });
      const data = res.data || {};

      const ventasFormateadas = Array.isArray(data.ventas_mensuales)
        ? data.ventas_mensuales.map((v) => {
            const [anio, mes] = (v.mes || "").split("-");
            return {
              ...v,
              mes_legible: mes
                ? `${mesesNombres[parseInt(mes) - 1]} ${anio}`
                : "Mes desconocido",
              total_ventas: parseInt(v.total_ventas) || 0,
              total_pedidos: parseInt(v.total_pedidos) || 0,
            };
          })
        : [];

      setReporte({
        total_ventas: parseInt(data.total_ventas) || 0,
        total_pedidos: parseInt(data.total_pedidos) || 0,
        ticket_promedio: parseInt(data.ticket_promedio) || 0,
        ventas_mensuales: ventasFormateadas,
        top_productos: data.top_productos || [],
      });
    } catch (error) {
      console.error("Error al obtener reportes:", error);
      Swal.fire({
        icon: "error",
        title: "Error al cargar datos",
        text: "No se pudieron cargar los reportes.",
        confirmButtonColor: "#A0522D",
      });

      setReporte({
        total_ventas: 0,
        total_pedidos: 0,
        ticket_promedio: 0,
        ventas_mensuales: [],
        top_productos: [],
      });
    } finally {
      setLoading(false);
    }
  };

  /* 🔹 Exportar a Excel */
  const exportarExcel = () => {
    if (!reporte) return;

    const wb = XLSX.utils.book_new();

    const ventasMes = reporte.ventas_mensuales.map((v) => ({
      Mes: v.mes_legible,
      Total_Ventas: v.total_ventas,
      Total_Pedidos: v.total_pedidos,
    }));

    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(ventasMes),
      "Ventas Mensuales"
    );

    const productos = reporte.top_productos.map((p) => ({
      Producto: p.nombre || "Sin nombre",
      Cantidad_Vendida: p.total_vendido,
      Total_Generado: p.total_generado,
    }));

    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(productos),
      "Productos Más Vendidos"
    );

    XLSX.writeFile(wb, "reporte_tienda.xlsx");
  };

  if (loading) {
    return (
      <div className="p-6 bg-[#FBF8F5] min-h-screen flex justify-center items-center text-[#3B3B3B]">
        Cargando reportes...
      </div>
    );
  }

  if (!reporte) {
    return (
      <div className="p-6 bg-[#FBF8F5] min-h-screen flex justify-center items-center text-[#3B3B3B]">
        No hay datos disponibles.
      </div>
    );
  }

  /* 🔹 Configurar gráfica */
  const lineData = {
    labels: reporte.ventas_mensuales.map((v) => v.mes_legible),
    datasets: [
      {
        label: "Ventas mensuales (COP)",
        data: reporte.ventas_mensuales.map((v) => v.total_ventas),
        borderColor: "#A0522D",
        backgroundColor: "rgba(160,82,45,0.1)",
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "#A0522D",
        pointRadius: 4,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: "#3B3B3B" } },
      y: {
        ticks: {
          color: "#3B3B3B",
          callback: (value) => formatoCOP(value),
        },
      },
    },
  };

  return (
    <div className="p-6 bg-[#FBF8F5] min-h-screen">
      
      {/* 🔹 Encabezado */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#3B3B3B]">Reportes de Ventas</h1>

        <button
          onClick={exportarExcel}
          className="flex items-center gap-2 bg-[#A0522D] text-white px-4 py-2 rounded-lg hover:bg-[#8C3F21] transition"
        >
          <FileDown size={18} />
          Exportar Excel
        </button>
      </div>

      {/* 🔹 Filtros */}
      <div className="mb-6 flex flex-wrap gap-4 items-end">

        <SelectCustom
          label="Filtrar por Categoría"
          options={categorias.map((c) => ({ value: c.id, label: c.nombre }))}
          value={categoria}
          onChange={(value) => setCategoria(value)}
          width="w-64"
        />

        <DatePickerCustom
          label="Filtrar por Fecha"
          selected={fechaSeleccionada}
          onChange={(date) => setFechaSeleccionada(date)}
        />

        <button
          onClick={cargarReportes}
          className="flex items-center gap-2 border border-[#A0522D] text-[#A0522D] px-4 py-2 rounded-lg hover:bg-[#E3D9C3] w-full sm:w-auto"
        >
          <Filter size={16} />
          Aplicar filtro
        </button>
      </div>

      {/* 🔹 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-[#DEDEDE] rounded-xl p-5 text-center shadow-sm">
          <p className="text-sm text-[#3B3B3B] mb-1">Total Ventas</p>
          <h2 className="text-2xl font-bold text-[#A0522D]">
            {formatoCOP(reporte.total_ventas)}
          </h2>
        </div>

        <div className="bg-white border border-[#DEDEDE] rounded-xl p-5 text-center shadow-sm">
          <p className="text-sm text-[#3B3B3B] mb-1">Pedidos</p>
          <h2 className="text-2xl font-bold text-[#A0522D]">
            {reporte.total_pedidos}
          </h2>
        </div>

        <div className="bg-white border border-[#DEDEDE] rounded-xl p-5 text-center shadow-sm">
          <p className="text-sm text-[#3B3B3B] mb-1">Ticket Promedio</p>
          <h2 className="text-2xl font-bold text-[#A0522D]">
            {formatoCOP(reporte.ticket_promedio)}
          </h2>
        </div>
      </div>

      {/* 🔹 Gráfica */}
      <div className="bg-white border border-[#DEDEDE] rounded-xl shadow-sm p-5 mb-8">
        <h3 className="text-lg font-semibold text-[#3B3B3B] mb-4">Ventas por Mes</h3>
        <div className="w-full h-[380px]">
          <Line data={lineData} options={lineOptions} />
        </div>
      </div>

      {/* 🔹 Tabla productos */}
      <div className="bg-white border border-[#DEDEDE] rounded-xl p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-[#3B3B3B] mb-4">
          Productos Más Vendidos
        </h3>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-[#E3D9C3] text-[#3B3B3B]">
              <tr>
                <th className="p-3">Producto</th>
                <th className="p-3 text-right">Cantidad</th>
                <th className="p-3 text-right">Total Generado</th>
              </tr>
            </thead>

            <tbody>
              {reporte.top_productos.length > 0 ? (
                reporte.top_productos.map((p, i) => (
                  <tr
                    key={i}
                    className="border-t border-[#DEDEDE] hover:bg-[#FBF8F5] transition"
                  >
                    <td className="p-3">{p.nombre || "Sin nombre"}</td>
                    <td className="p-3 text-right">{p.total_vendido}</td>
                    <td className="p-3 text-right">
                      {formatoCOP(p.total_generado)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="p-3 text-center text-gray-500">
                    No hay productos vendidos
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default ReportesAdmin;
