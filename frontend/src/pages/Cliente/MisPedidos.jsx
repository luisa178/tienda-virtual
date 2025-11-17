import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import NavbarPublic from "../../components/public/NavbarPublic";
import Footer from "../../components/public/Footer";
import { Search, Package, Loader2 } from "lucide-react";
import SelectCustom from "../../components/admin/SelectCustom";
import PedidoCard from "../../components/pedidos/PedidoCard";
import ModalDetallePedidoCliente from "../../components/pedidos/ModalDetallePedidoCliente"; // ⭐ IMPORTANTE

const estados = [
  { label: "Todos", value: "" },
  { label: "Pendiente", value: "pendiente" },
  { label: "Pagado", value: "pagado" },
  { label: "Enviado", value: "enviado" },
  { label: "Cancelado", value: "cancelado" },
];

const MisPedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [estadoFiltro, setEstadoFiltro] = useState("");
  const [search, setSearch] = useState("");

  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null); // ⭐ MODAL

  // ================================
  // Cargar pedidos
  // ================================
  const cargarPedidos = () => {
    setLoading(true);

    api
      .get("/pedidos", {
        params: {
          estado: estadoFiltro,
          search: search,
          per_page: 50,
        },
      })
      .then((res) => {
        setPedidos(res.data.data || []);
      })
      .catch((err) => {
        console.error("Error cargando pedidos:", err);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    cargarPedidos();
  }, [estadoFiltro]);

  const buscar = (e) => {
    e.preventDefault();
    cargarPedidos();
  };

  // ================================
  // Bloquear scroll cuando el modal esté abierto
  // ================================
  useEffect(() => {
    if (pedidoSeleccionado) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [pedidoSeleccionado]);

  return (
    <>
      <NavbarPublic />

      <div className="w-full min-h-screen bg-[#FBF8F5] py-10 px-6 flex justify-center">
        <div className="w-full max-w-5xl">

          <h1 className="text-3xl font-semibold text-gray-800 mb-6">
            Mis pedidos
          </h1>

          {/* ==================================== */}
          {/* FILTROS */}
          {/* ==================================== */}
          <div className="bg-white p-6 rounded-xl shadow-md mb-8">
            <form onSubmit={buscar} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">

              {/* Buscador */}
              <div className="relative lg:col-span-6">
                <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Buscar por ID de pedido..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-50 outline-none"
                />
              </div>

              {/* Select estado */}
              <div className="lg:col-span-4">
                <SelectCustom
                  label="Estado"
                  options={estados}
                  value={estadoFiltro}
                  onChange={(v) => setEstadoFiltro(v)}
                  width="w-full"
                />
              </div>

              {/* Botón Buscar */}
              <div className="lg:col-span-2">
                <button className="w-full bg-[#A0522D] text-white px-4 py-2 rounded-lg hover:bg-[#8d4927] transition font-medium">
                  Buscar
                </button>
              </div>

            </form>
          </div>

          {/* ==================================== */}
          {/* LISTADO */}
          {/* ==================================== */}
          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="animate-spin text-[#A0522D]" size={40} />
            </div>
          ) : pedidos.length === 0 ? (
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <Package size={40} className="mx-auto text-gray-500 mb-3" />
              <p className="text-gray-600">Aún no tienes pedidos registrados.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {pedidos.map((pedido) => (
                <PedidoCard
                  key={pedido.id}
                  pedido={pedido}
                  onClick={() => setPedidoSeleccionado(pedido)} // ⭐ ABRIR MODAL
                />
              ))}
            </div>
          )}

        </div>
      </div>

      <Footer />

      {/* ==================================== */}
      {/* MODAL DE DETALLES */}
      {/* ==================================== */}
      {pedidoSeleccionado && (
        <ModalDetallePedidoCliente
          pedido={pedidoSeleccionado}
          onClose={() => setPedidoSeleccionado(null)}
        />
      )}
    </>
  );
};

export default MisPedidos;
