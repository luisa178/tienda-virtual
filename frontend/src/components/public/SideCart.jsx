import React, { useEffect, useState } from "react";
import { X, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const formatoCOP = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(valor || 0);

const SideCart = ({ abierto, onClose }) => {
  const navigate = useNavigate();
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    if (abierto) {
      const data = JSON.parse(localStorage.getItem("carrito")) || [];
      setCarrito(data);
    }
  }, [abierto]);

  const actualizarLocal = (items) => {
    setCarrito(items);
    localStorage.setItem("carrito", JSON.stringify(items));

    // actualizar navbar
    window.dispatchEvent(new Event("carrito-updated"));
  };

  const aumentar = (id) => {
    const nuevo = carrito.map((prod) =>
      prod.id === id ? { ...prod, cantidad: prod.cantidad + 1 } : prod
    );
    actualizarLocal(nuevo);
  };

  const disminuir = (id) => {
    const nuevo = carrito.map((prod) =>
      prod.id === id
        ? { ...prod, cantidad: Math.max(prod.cantidad - 1, 1) }
        : prod
    );
    actualizarLocal(nuevo);
  };

  const eliminar = (id) => {
    const nuevo = carrito.filter((p) => p.id !== id);
    actualizarLocal(nuevo);
  };

  const vaciarCarrito = () => {
    actualizarLocal([]);
  };

  const subtotal = carrito.reduce(
    (acc, item) => acc + item.precio_venta * item.cantidad,
    0
  );

  return (
    <>
      {/* Overlay */}
      {abierto && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        ></div>
      )}

      {/* Panel lateral */}
      <div
        className={`fixed top-0 right-0 h-full w-[420px] bg-white shadow-xl z-50 
        transform transition-transform duration-300 ease-out
        ${abierto ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6 flex justify-between items-center border-b">
          <h2 className="text-2xl font-bold text-[#3B3B3B]">Carrito</h2>

          <button onClick={onClose}>
            <X size={26} className="text-[#3B3B3B]" />
          </button>
        </div>

        {/* Lista productos */}
        <div className="p-4 overflow-y-auto h-[60vh] space-y-4">
          {carrito.length > 0 ? (
            carrito.map((prod) => (
              <div
                key={prod.id}
                className="flex items-center gap-3 bg-[#FAF7F3] border border-[#E3D9C3] p-3 rounded-xl"
              >
                <img
                  src={prod.imagen_destacada}
                  alt={prod.nombre}
                  className="w-20 h-24 rounded-lg object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-semibold text-[#3B3B3B]">
                    {prod.nombre}
                  </h3>

                  {prod.talla && (
                    <p className="text-sm text-gray-600">
                      Talla: {prod.talla}
                    </p>
                  )}

                  {/* Cantidad estilo ProductCard */}
                  <div className="flex items-center gap-2 mt-2 mb-1">
                    <button
                      onClick={() => disminuir(prod.id)}
                      className="bg-[#E3D9C3] text-[#A0522D] text-lg font-semibold 
                      w-8 h-8 rounded-l-md flex items-center justify-center hover:bg-[#D4C9A5] transition"
                    >
                      −
                    </button>

                    <div className="w-10 h-8 bg-white border-t border-b border-[#E3D9C3] 
                    flex items-center justify-center text-[#3B3B3B] font-medium select-none">
                      {prod.cantidad}
                    </div>

                    <button
                      onClick={() => aumentar(prod.id)}
                      className="bg-[#E3D9C3] text-[#A0522D] text-lg font-semibold 
                      w-8 h-8 rounded-r-md flex items-center justify-center hover:bg-[#D4C9A5] transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <p className="font-bold text-[#3B3B3B]">
                    {formatoCOP(prod.precio_venta)}
                  </p>

                  <button onClick={() => eliminar(prod.id)}>
                    <Trash2 size={18} className="text-red-500 mt-2" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 mt-10">
              Tu carrito está vacío.
            </p>
          )}
        </div>

        {/* Subtotal */}
        <div className="px-6 py-4 border-t">
          <div className="flex justify-between mb-4">
            <span className="font-medium text-[#3B3B3B]">Subtotal</span>
            <span className="font-bold text-[#D4A017]">
              {formatoCOP(subtotal)}
            </span>
          </div>

          {/* FINALIZAR COMPRA */}
          <button
            disabled={carrito.length === 0}
            onClick={() => {
              if (carrito.length === 0) return;
              onClose(); // Cerrar carrito
              navigate("/checkout"); // Ir al checkout
            }}
            className={`w-full py-3 rounded-xl text-white font-semibold mb-3 transition
              ${
                carrito.length === 0
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-[#A0522D] hover:bg-[#8c3f21]"
              }
            `}
          >
            FINALIZAR COMPRA
          </button>

          {/* Vaciar carrito */}
          <button
            onClick={vaciarCarrito}
            className="w-full py-3 rounded-xl bg-[#F3ECE3] text-[#A0522D] font-semibold"
          >
            VACIAR CARRITO
          </button>
        </div>
      </div>
    </>
  );
};

export default SideCart;
