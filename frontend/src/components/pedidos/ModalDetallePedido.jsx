import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import SelectCustom from "../admin/SelectCustom";
import { X, User, FileText, Phone, MapPin } from "lucide-react";
import Swal from "sweetalert2";

const ModalDetallePedido = ({ pedido, onClose }) => {
  const [detalle, setDetalle] = useState(null);
  const [nuevoEstado, setNuevoEstado] = useState(pedido.estado);

  useEffect(() => {
    api.get(`/admin/pedidos/${pedido.id}`).then((res) => setDetalle(res.data));
  }, [pedido]);

  const actualizarEstado = async () => {
    try {
      await api.put(`/admin/pedidos/${pedido.id}/estado`, {
        estado: nuevoEstado,
      });
      Swal.fire({
        icon: "success",
        title: "Estado actualizado",
        text: `El pedido #${pedido.id} fue actualizado.`,
        confirmButtonColor: "#A0522D",
      });
      onClose();
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo actualizar el estado.",
        confirmButtonColor: "#A0522D",
      });
    }
  };

  if (!detalle) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-full sm:w-[420px] max-h-[90vh] overflow-y-auto relative animate-fadeIn">
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-[#A0522D]"
        >
          <X />
        </button>

        <div className="p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#3B3B3B]">
            Pedido #{detalle.id}
          </h2>
          <p className="text-sm text-gray-600 border-b border-[#DEDEDE] pb-2">
            Fecha de compra:{" "}
            <span className="font-medium">
              {new Date(detalle.created_at).toLocaleDateString()}
            </span>
          </p>

          {/* Info del cliente */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-[#DEDEDE] pb-2">
              <User size={18} className="text-[#A0522D]" />
              <div>
                <p className="text-sm font-semibold text-[#3B3B3B]">Cliente</p>
                <p className="text-sm">{detalle.user?.nombre}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 border-b border-[#DEDEDE] pb-2">
              <FileText size={18} className="text-[#A0522D]" />
              <div>
                <p className="text-sm font-semibold text-[#3B3B3B]">
                  Documento de Identidad
                </p>
                <p className="text-sm">
                  {detalle.user?.documento || "No disponible"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 border-b border-[#DEDEDE] pb-2">
              <Phone size={18} className="text-[#A0522D]" />
              <div>
                <p className="text-sm font-semibold text-[#3B3B3B]">
                  Número de Celular
                </p>
                <p className="text-sm">
                  {detalle.user?.telefono || "No disponible"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 border-b border-[#DEDEDE] pb-2">
              <MapPin size={18} className="text-[#A0522D]" />
              <div>
                <p className="text-sm font-semibold text-[#3B3B3B]">
                  Dirección de Envío
                </p>
                <p className="text-sm">
                  {detalle.user?.direccion || "No disponible"}
                </p>
              </div>
            </div>
          </div>

          {/* Productos comprados */}
          <div className="mt-4 space-y-3">
            {detalle.detalles.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border border-[#DEDEDE] rounded-lg p-3"
              >
                <div className="flex items-center gap-3">
                  {item.producto?.imagen ? (
                    <img
                      src={`${import.meta.env.VITE_API_BASE_URL}/storage/${item.producto.imagen}`}
                      alt={item.producto.nombre}
                      className="w-12 h-12 object-cover rounded-md border"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-[#E3D9C3] rounded-md" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-[#3B3B3B]">
                      {item.producto?.nombre}
                    </p>
                    <p className="text-xs text-gray-500">
                      x{item.cantidad} — Talla: {item.talla || "N/A"}
                    </p>
                  </div>
                </div>
                <p className="font-medium text-sm text-[#3B3B3B]">
                  ${item.subtotal.toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex justify-end mt-2 font-bold text-[#A0522D]">
            Total: ${detalle.total.toLocaleString()}
          </div>

          {/* Selector de estado con tu componente */}
          <div className="mt-6">
            <SelectCustom
              label="Cambiar estado del pedido"
              value={nuevoEstado}
              onChange={setNuevoEstado}
              options={[
                { label: "Pendiente", value: "pendiente" },
                { label: "Pagado", value: "pagado" },
                { label: "Enviado", value: "enviado" },
                { label: "Cancelado", value: "cancelado" },
              ]}
              width="w-full"
            />
          </div>

          {/* Botones */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="w-1/2 py-2 border border-[#A0522D] text-[#A0522D] rounded-md font-medium hover:bg-[#E3D9C3]"
            >
              Cancelar
            </button>
            <button
              onClick={actualizarEstado}
              className="w-1/2 py-2 bg-[#A0522D] text-white rounded-md font-medium hover:bg-[#8C3F21]"
            >
              Actualizar Estado
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalDetallePedido;



