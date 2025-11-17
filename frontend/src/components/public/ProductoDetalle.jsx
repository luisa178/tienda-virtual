import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axiosClient";
import { ShoppingCart, Check } from "lucide-react";
import NavbarPublic from "../../components/public/NavbarPublic";
import Footer from "../../components/public/Footer";

const formatoCOP = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(valor || 0);

const ProductoDetalle = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);
  const [imagenPrincipal, setImagenPrincipal] = useState("");
  const [tallaSeleccionada, setTallaSeleccionada] = useState(null);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const res = await api.get(`/productos-public/${id}`);
        setProducto(res.data);

        setImagenPrincipal(res.data.imagen_destacada);
      } catch (error) {
        console.error("Error al cargar producto:", error);
      }
    };
    fetchProducto();
  }, [id]);

  if (!producto)
    return (
      <>
        <NavbarPublic />
        <div className="flex justify-center items-center min-h-screen bg-[#FBF8F5]">
          <p className="text-[#A0522D] text-lg font-medium animate-pulse">
            Cargando producto...
          </p>
        </div>
        <Footer />
      </>
    );

  /* AGREGAR AL CARRITO */
  const handleAddToCart = () => {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const existente = carrito.find(
      (item) => item.id === producto.id && item.talla === tallaSeleccionada
    );

    if (existente) {
      existente.cantidad += cantidad;
    } else {
      carrito.push({
        ...producto,
        cantidad,
        talla: tallaSeleccionada,
      });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  return (
    <>
      <NavbarPublic />

      <main className="bg-[#FBF8F5] min-h-screen py-12 px-4 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-sm border border-[#E3D9C3] p-8">
            
            {/* IMAGEN + GALERÍA */}
            <div className="flex flex-col items-center">
              <div className="w-full border border-[#DEDEDE] rounded-xl overflow-hidden">
                <img
                  src={imagenPrincipal}
                  alt={producto.nombre}
                  className="w-full h-[480px] object-cover"
                />
              </div>

              {producto.galeria?.length > 0 && (
                <div className="flex gap-3 mt-4">
                  {producto.galeria.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`galeria-${i}`}
                      className={`w-20 h-20 object-cover rounded-lg cursor-pointer border transition ${
                        imagenPrincipal === img
                          ? "border-[#A0522D]"
                          : "border-[#DEDEDE] hover:border-[#A0522D]"
                      }`}
                      onClick={() => setImagenPrincipal(img)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* INFORMACIÓN DEL PRODUCTO */}
            <div className="flex flex-col justify-start">

              {/* Nombre */}
              <h1 className="text-2xl md:text-3xl font-semibold text-[#3B3B3B] mb-3">
                {producto.nombre}
              </h1>

              {/* Precio */}
              <p className="text-[#D4A017] text-2xl font-bold mb-4">
                {formatoCOP(producto.precio_venta)}
              </p>

              {/* Tallas */}
              <div className="mb-6">
                <h3 className="text-[#3B3B3B] font-medium mb-2">Talla</h3>

                <div className="flex gap-2 flex-wrap">
                  {(producto.talla || []).map((talla) => (
                    <button
                      key={talla}
                      onClick={() => setTallaSeleccionada(talla)}
                      className={`px-3 py-1 rounded-md border text-sm font-medium transition ${
                        tallaSeleccionada === talla
                          ? "bg-[#A0522D] text-white border-[#A0522D]"
                          : "border-[#E3D9C3] text-[#3B3B3B] hover:border-[#A0522D]"
                      }`}
                    >
                      {talla}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cantidad */}
              <div className="mb-6">
                <h3 className="text-[#3B3B3B] font-medium mb-2">Cantidad</h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => cantidad > 1 && setCantidad(cantidad - 1)}
                    className="w-8 h-8 bg-[#E3D9C3] rounded-md hover:bg-[#D4C7A3]"
                  >
                    −
                  </button>

                  <span className="text-lg font-medium w-8 text-center">
                    {cantidad}
                  </span>

                  <button
                    onClick={() => setCantidad(cantidad + 1)}
                    className="w-8 h-8 bg-[#A0522D] text-white rounded-md hover:bg-[#8C3F21]"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Botón carrito */}
              <button
                onClick={handleAddToCart}
                disabled={agregado || !tallaSeleccionada}
                className={`flex items-center justify-center gap-2 w-full md:w-64 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  agregado
                    ? "bg-[#D4A017] text-white cursor-default"
                    : tallaSeleccionada
                    ? "bg-[#A0522D] text-white hover:bg-[#8C3F21]"
                    : "bg-gray-300 text-white cursor-not-allowed"
                }`}
              >
                {agregado ? (
                  <>
                    <Check size={16} />
                    Agregado al carrito
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    Añadir al carrito
                  </>
                )}
              </button>

              {/* Descripción */}
              <div className="mt-8">
                <h3 className="text-[#3B3B3B] font-semibold mb-2 text-lg">
                  Descripción
                </h3>
                <p className="text-[#4B3C2E] text-sm leading-relaxed">
                  {producto.descripcion ||
                    "Este producto no tiene descripción disponible."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ProductoDetalle;
