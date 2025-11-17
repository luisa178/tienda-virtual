import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import { Eye, RotateCw, Search, XCircle } from "lucide-react";
import ModalDetallePedido from "../../components/pedidos/ModalDetallePedido";
import ModalCambiarEstado from "../../components/pedidos/ModalCambiarEstado";
import SelectCustom from "../../components/admin/SelectCustom";
import DatePickerCustom from "../../components/admin/DatePickerCustom";
import { format } from "date-fns";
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

const estados = [
  { label: "Pendiente", value: "pendiente" },
  { label: "Pagado", value: "pagado" },
  { label: "Enviado", value: "enviado" },
  { label: "Cancelado", value: "cancelado" },
];

const PedidosAdmin = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({ estado: "", search: "" });
  const [rangoFechas, setRangoFechas] = useState([
    { startDate: null, endDate: null, key: "selection" },
  ]);
  const [pagina, setPagina] = useState(1);
  const [ultimaPagina, setUltimaPagina] = useState(1);
  const [selectedPedido, setSelectedPedido] = useState(null);
  const [pedidoCambio, setPedidoCambio] = useState(null);

  useEffect(() => {
    cargarPedidos();
  }, [filtros, rangoFechas, pagina]);

  const cargarPedidos = async () => {
    try {
      setLoading(true);
      const params = {
        page: pagina,
        estado: filtros.estado || undefined,
        search: filtros.search || undefined,
        fecha_inicio: rangoFechas[0].startDate
          ? format(rangoFechas[0].startDate, "yyyy-MM-dd")
          : undefined,
        fecha_fin: rangoFechas[0].endDate
          ? format(rangoFechas[0].endDate, "yyyy-MM-dd")
          : rangoFechas[0].startDate
          ? format(rangoFechas[0].startDate, "yyyy-MM-dd")
          : undefined,
      };

      const res = await api.get("/admin/pedidos", { params });
      const pedidosLimpios = (res.data.data || []).map((p) => ({
        ...p,
        total: parseInt(p.total) || 0, // ✅ asegura número entero
      }));

      setPedidos(pedidosLimpios);
      setUltimaPagina(res.data.last_page || 1);
    } catch (error) {
      console.error("Error al cargar pedidos:", error);
      Swal.fire({
        icon: "error",
        title: "Error al cargar pedidos",
        text: "No se pudieron obtener los pedidos.",
        confirmButtonColor: "#A0522D",
      });
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Limpiar filtros
  const limpiarFiltros = () => {
    setFiltros({ estado: "", search: "" });
    setRangoFechas([{ startDate: null, endDate: null, key: "selection" }]);
    setPagina(1);
  };

  return (
    <div className="p-6 bg-[#FBF8F5] min-h-screen relative">
      <h1 className="text-2xl font-bold mb-6 text-[#3B3B3B]">Pedidos</h1>

      {/* 🔹 Filtros */}
      <div className="flex flex-wrap gap-4 mb-6 items-end">
        {/* Buscador */}
        <div className="flex flex-col w-56">
          <label className="text-sm text-[#3B3B3B] mb-1">Buscar</label>
          <div className="flex items-center border border-[#A0522D] bg-[#FBF8F5] rounded-lg px-3 shadow-sm h-[42px]">
            <Search className="text-[#A0522D] mr-2" size={16} />
            <input
              type="text"
              placeholder="Cliente o número de pedido..."
              className="outline-none text-sm bg-transparent w-full text-[#3B3B3B] placeholder:text-[#6B5C4A]"
              value={filtros.search}
              onChange={(e) => {
                setPagina(1);
                setFiltros({ ...filtros, search: e.target.value });
              }}
            />
          </div>
        </div>

        {/* Estado */}
        <SelectCustom
          label="Estado"
          options={[{ label: "Todos", value: "" }, ...estados]}
          value={filtros.estado}
          onChange={(value) => {
            setPagina(1);
            setFiltros({ ...filtros, estado: value });
          }}
          width="w-56"
        />

        {/* 📅 Fecha */}
        <DatePickerCustom
          label="Fecha"
          onChange={(range) => {
            if (range) {
              setPagina(1);
              setRangoFechas([range]);
            } else {
              setRangoFechas([{ startDate: null, endDate: null, key: "selection" }]);
            }
          }}
        />

        {/* Limpiar filtros */}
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

      {/* 🔹 Tabla */}
      <div className="bg-white border border-[#DEDEDE] rounded-2xl shadow-sm overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#E3D9C3] text-[#3B3B3B]">
            <tr>
              <th className="p-3"># Pedido</th>
              <th className="p-3">Cliente</th>
              <th className="p-3">Fecha</th>
              <th className="p-3">Estado</th>
              <th className="p-3 text-right">Total</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">
                  Cargando pedidos...
                </td>
              </tr>
            ) : pedidos.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">
                  No hay pedidos disponibles
                </td>
              </tr>
            ) : (
              pedidos.map((pedido) => (
                <tr
                  key={pedido.id}
                  className="border-t border-[#DEDEDE] hover:bg-[#FBF8F5] transition"
                >
                  <td className="p-3 font-medium">{pedido.id}</td>
                  <td className="p-3">{pedido.user?.nombre || "Sin cliente"}</td>
                  <td className="p-3">
                    {new Date(pedido.created_at).toLocaleDateString("es-CO")}
                  </td>
                  <td className="p-3">
                    <span
                      className="px-2 py-1 rounded-full text-xs font-medium text-[#3B3B3B]"
                      style={{
                        backgroundColor:
                          {
                            pendiente: "#E3D9C3",
                            pagado: "#B7D7A8",
                            enviado: "#A4C2F4",
                            cancelado: "#E6B8AF",
                          }[pedido.estado] || "#DDD",
                      }}
                    >
                      {pedido.estado}
                    </span>
                  </td>
                  <td className="p-3 text-right font-semibold text-[#3B3B3B]">
                    {formatoCOP(pedido.total)}
                  </td>
                  <td className="p-3 text-center flex justify-center gap-4">
                    {/* Ver detalles */}
                    <div className="relative group">
                      <Eye
                        size={18}
                        className="text-[#A0522D] cursor-pointer hover:text-[#8C3F21]"
                        onClick={() => setSelectedPedido(pedido)}
                      />
                      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#3B3B3B] text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 transition pointer-events-none">
                        Ver Detalles
                      </span>
                    </div>

                    {/* Cambiar estado */}
                    <div className="relative group">
                      <RotateCw
                        size={18}
                        className="text-[#A0522D] cursor-pointer hover:text-[#8C3F21]"
                        onClick={() => setPedidoCambio(pedido)}
                      />
                      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#3B3B3B] text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 transition pointer-events-none">
                        Cambiar Estado
                      </span>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 🔹 Paginación */}
      <div className="flex justify-center items-center gap-3 mt-4">
        <button
          onClick={() => pagina > 1 && setPagina(pagina - 1)}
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
          Página {pagina} de {ultimaPagina}
        </span>
        <button
          onClick={() => pagina < ultimaPagina && setPagina(pagina + 1)}
          disabled={pagina === ultimaPagina}
          className={`px-3 py-1 rounded-md border ${
            pagina === ultimaPagina
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-[#E3D9C3] text-[#3B3B3B] hover:bg-[#A0522D] hover:text-white"
          }`}
        >
          Siguiente
        </button>
      </div>

      {/* 🔹 Modales */}
      {selectedPedido && (
        <ModalDetallePedido
          pedido={selectedPedido}
          onClose={() => setSelectedPedido(null)}
        />
      )}
      {pedidoCambio && (
        <ModalCambiarEstado
          pedido={pedidoCambio}
          onClose={() => setPedidoCambio(null)}
          onUpdate={cargarPedidos}
        />
      )}
    </div>
  );
};

export default PedidosAdmin;
