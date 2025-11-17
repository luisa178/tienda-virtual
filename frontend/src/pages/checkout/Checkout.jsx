import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import NavbarPublic from "../../components/public/NavbarPublic";
import Footer from "../../components/public/Footer";

const Checkout = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [carrito, setCarrito] = useState([]);
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState(null);

  const [form, setForm] = useState({
    nombre_completo: "",
    documento: "",
    direccion: "",
    barrio: "",
    ciudad: "",
    metodo_pago: "nequi",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ============================================================
  // 🔥 REDIRECCIÓN AUTOMÁTICA CUANDO REGRESA DE WHATSAPP
  // ============================================================
  useEffect(() => {
    const pedidoHecho = localStorage.getItem("pedido_realizado");

    if (pedidoHecho === "1") {
      localStorage.removeItem("pedido_realizado");
      navigate("/MisPedidos");
    }
  }, []);

  // ============================================================
  // Cargar carrito + usuario
  // ============================================================
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("carrito")) || [];
    const userData = JSON.parse(localStorage.getItem("user")) || null;

    setCarrito(cart);
    setUser(userData);

    if (userData) {
      setForm((prev) => ({
        ...prev,
        nombre_completo: `${userData.nombre} ${userData.apellido}`,
      }));
    }
  }, []);

  // ============================================================
  // Cargar configuración de la tienda
  // ============================================================
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/configuracion/public")
      .then((res) => setConfig(res.data))
      .catch((err) => console.log("Error cargando configuración:", err));
  }, []);

  // Total sin envío
  const total = carrito.reduce(
    (acc, item) => acc + item.precio_venta * item.cantidad,
    0
  );

  // ============================================================
  // Confirmar pedido → WhatsApp
  // ============================================================
  const handleConfirmar = () => {
    if (!user) return alert("Debes iniciar sesión.");

    if (!config?.telefono_contacto) {
      alert("El administrador no configuró un número de WhatsApp");
      return;
    }

    const numero = config.telefono_contacto.replace(/\D/g, "");
    const mensajeBase = config.mensaje_whatsapp || "Hola, quiero confirmar mi pedido";

    // ============================
    // MENSAJE LIMPIO
    // ============================
    let mensaje = `${mensajeBase}\n\n`;

    mensaje += `👤 *Cliente:* ${form.nombre_completo}\n`;
    mensaje += `🪪 *Documento:* ${form.documento}\n`;
    mensaje += `🏠 *Dirección:* ${form.direccion}, ${form.barrio}, ${form.ciudad}\n`;
    mensaje += `💳 *Método de pago:* ${form.metodo_pago}\n\n`;

    mensaje += `🛍️ *Productos:*\n`;

    carrito.forEach((item) => {
      mensaje += `• ${item.nombre} (x${item.cantidad}) - $${item.precio_venta * item.cantidad}\n`;
    });

    mensaje += `\n💰 *Total a pagar:* $${total}\n\n`;
    mensaje += `📸 Enviaré el comprobante del pago para validar mi pedido.`;

    // URL final
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    // ============================================================
    // 🔥 Guardar pedido_realizado para redirigir luego
    // ============================================================
    localStorage.setItem("pedido_realizado", "1");

    // Limpiar carrito
    localStorage.removeItem("carrito");

    // Ir a WhatsApp
    window.location.href = url;
  };

  return (
    <>
      <NavbarPublic />

      <div className="w-full min-h-screen bg-[#F5F5F5] py-10 px-6 flex justify-center">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* DATOS ENVÍO */}
          <div className="bg-white rounded-xl p-8 shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Detalles de Envío
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                name="nombre_completo"
                placeholder="Nombre completo"
                value={form.nombre_completo}
                onChange={handleChange}
                className="w-full bg-gray-50 border rounded-lg p-3 outline-none"
              />

              <input
                type="text"
                name="documento"
                placeholder="Documento"
                value={form.documento}
                onChange={handleChange}
                className="w-full bg-gray-50 border rounded-lg p-3 outline-none"
              />

              <input
                type="text"
                name="direccion"
                placeholder="Dirección"
                value={form.direccion}
                onChange={handleChange}
                className="w-full bg-gray-50 border rounded-lg p-3 outline-none"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="barrio"
                  placeholder="Barrio"
                  value={form.barrio}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border rounded-lg p-3 outline-none"
                />

                <input
                  type="text"
                  name="ciudad"
                  placeholder="Ciudad"
                  value={form.ciudad}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border rounded-lg p-3 outline-none"
                />
              </div>

              {/* MÉTODO DE PAGO */}
              <div className="mt-6">
                <h3 className="font-medium text-gray-800 mb-3">Método de pago</h3>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="metodo_pago"
                      value="nequi"
                      checked={form.metodo_pago === "nequi"}
                      onChange={handleChange}
                    />
                    <span>Nequi</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="metodo_pago"
                      value="daviplata"
                      checked={form.metodo_pago === "daviplata"}
                      onChange={handleChange}
                    />
                    <span>Daviplata</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="metodo_pago"
                      value="transferencia"
                      checked={form.metodo_pago === "transferencia"}
                      onChange={handleChange}
                    />
                    <span>Transferencia bancaria</span>
                  </label>
                </div>
              </div>

              <button
                onClick={handleConfirmar}
                disabled={loading}
                className="mt-6 w-full bg-[#A0522D] text-white py-3 rounded-lg hover:bg-[#8d4927] transition font-medium"
              >
                {loading ? "Procesando..." : "CONFIRMAR COMPRA"}
              </button>
            </div>
          </div>

          {/* RESUMEN DEL PEDIDO */}
          <div className="bg-white rounded-xl p-8 shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Resumen del Pedido
            </h2>

            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
              {carrito.map((item) => (
                <div key={item.id} className="flex justify-between border-b pb-4">
                  <div className="flex gap-4">
                    <img
                      src={item.imagen_destacada || item.imagen}
                      className="w-16 h-16 rounded object-cover"
                    />
                    <div>
                      <p className="font-medium">{item.nombre}</p>
                      <p className="text-sm text-gray-600">x{item.cantidad}</p>
                    </div>
                  </div>
                  <p className="font-medium">
                    ${new Intl.NumberFormat("es-CO").format(
                      item.precio_venta * item.cantidad
                    )}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 mt-6 space-y-2">
              <div className="flex justify-between text-lg font-semibold text-[#A0522D]">
                <span>Total</span>
                <span>${new Intl.NumberFormat("es-CO").format(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Checkout;
