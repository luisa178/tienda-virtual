import React, { useEffect } from "react";
import { X } from "lucide-react";

const ModalDetallePedidoCliente = ({ pedido, onClose }) => {
  if (!pedido) return null;

  // Cerrar con ESC
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Construir URL del storage
  const buildURL = (path) =>
    path ? `http://localhost:8000/storage/${path}` : "/placeholder.png";

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center p-4">

      {/* MODAL */}
      <div className="bg-[#FBF8F5] w-full max-w-3xl rounded-2xl shadow-xl overflow-hidden animate-fadeIn">
        
        {/* HEADER */}
        <div className="bg-[#A0522D] text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            Pedido #{pedido.id}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh]">

          {/* ESTADO */}
          <div>
            <span className="font-semibold text-[#A0522D]">Estado:</span>{" "}
            <span
              className={`px-3 py-1 rounded-lg text-sm ${
                pedido.estado === "pendiente"
                  ? "bg-yellow-200 text-yellow-800"
                  : pedido.estado === "pagado"
                  ? "bg-green-200 text-green-800"
                  : pedido.estado === "enviado"
                  ? "bg-blue-200 text-blue-800"
                  : "bg-red-200 text-red-800"
              }`}
            >
              {pedido.estado}
            </span>
          </div>

          {/* DATOS DEL CLIENTE */}
          <div className="bg-white rounded-xl p-4 shadow border border-[#DEDEDE]">
            <h3 className="font-semibold text-[#A0522D] mb-2">Datos del cliente</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <p><strong>Nombre:</strong> {pedido.nombre_completo}</p>
              <p><strong>Documento:</strong> {pedido.documento || "—"}</p>
              <p><strong>Dirección:</strong> {pedido.direccion}</p>
              <p><strong>Barrio:</strong> {pedido.barrio}</p>
              <p><strong>Ciudad:</strong> {pedido.ciudad}</p>
              <p><strong>Método de pago:</strong> {pedido.metodo_pago}</p>
            </div>
          </div>

          {/* PRODUCTOS */}
          <div className="bg-white rounded-xl p-4 shadow border border-[#DEDEDE]">
            <h3 className="font-semibold text-[#A0522D] mb-2">Productos</h3>

            <div className="space-y-4">
              {pedido.detalles?.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-[#FBF8F5] rounded-lg p-3 border border-[#DEDEDE]"
                >
                  <img
                    src={
                      item.producto?.imagen_destacada
                        ? buildURL(item.producto.imagen_destacada)
                        : item.producto?.imagen
                        ? buildURL(item.producto.imagen)
                        : "/placeholder.png"
                    }
                    alt={item.producto?.nombre}
                    className="w-20 h-20 rounded-lg object-cover border border-[#DEDEDE]"
                  />

                  <div className="flex-1">
                    <p className="font-semibold text-[#A0522D]">
                      {item.producto?.nombre}
                    </p>
                    <p className="text-sm text-gray-700">
                      Cantidad: {item.cantidad}
                    </p>
                    <p className="text-sm text-gray-700">
                      Precio: ${item.precio_unitario.toLocaleString("es-CO")}
                    </p>
                    <p className="font-semibold">
                      Subtotal: ${item.subtotal.toLocaleString("es-CO")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RESUMEN */}
          <div className="bg-white rounded-xl p-4 shadow border border-[#DEDEDE]">
            <h3 className="font-semibold text-[#A0522D] mb-2">Resumen</h3>

            <div className="text-sm space-y-2">
              <p className="flex justify-between">
                <span>Subtotal:</span>
                <span>${pedido.subtotal.toLocaleString("es-CO")}</span>
              </p>
              <p className="flex justify-between">
                <span>Envío:</span>
                <span>${pedido.envio.toLocaleString("es-CO")}</span>
              </p>

              <p className="flex justify-between font-semibold text-lg text-[#A0522D] pt-2 border-t border-[#DEDEDE]">
                <span>Total:</span>
                <span>${pedido.total.toLocaleString("es-CO")}</span>
              </p>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-4 flex justify-end bg-[#FBF8F5] border-t border-[#DEDEDE]">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#A0522D] text-white rounded-lg hover:bg-[#8a4427] transition"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalDetallePedidoCliente;
