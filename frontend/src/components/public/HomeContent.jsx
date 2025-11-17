import React, { useEffect, useRef, useState } from "react";
import api from "../../api/axiosClient";
import ProductCard from "../../components/public/ProductCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HomeContent = () => {
  const [config, setConfig] = useState(null);
  const [ofertas, setOfertas] = useState([]);
  const [masVendidos, setMasVendidos] = useState([]);

  const scrollRefs = {
    ofertas: useRef(null),
    masVendidos: useRef(null),
  };

  // 🚀 Cargar configuración y productos
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/configuracion/public");
        setConfig(res.data);

        // 🛍️ Ofertas visibles
        if (res.data.ofertas_visibles?.length > 0) {
          const ofertasRes = await api.get("/productos-public", {
            params: { ids: JSON.stringify(res.data.ofertas_visibles) },
          });
          setOfertas(ofertasRes.data.data || ofertasRes.data || []);
        }

        // 🏆 Más vendidos
        if (res.data.mostrar_mas_vendidos) {
          let vendidosRes;
          if (res.data.mas_vendidos_manual?.length > 0) {
            vendidosRes = await api.get("/productos-public", {
              params: { ids: res.data.mas_vendidos_manual },
            });
          } else {
            vendidosRes = await api.get("/productos-public/mas-vendidos");
          }
          setMasVendidos(vendidosRes.data.data || []);
        }
      } catch (error) {
        console.error("Error cargando datos del home:", error);
      }
    };

    fetchData();
  }, []);

  // ➡️ Scroll horizontal con flechas
  const scroll = (section, direction) => {
    const container = scrollRefs[section].current;
    if (!container) return;
    const scrollAmount = direction === "left" ? -300 : 300;
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  // 🛒 Agregar al carrito
  const handleAddToCart = (producto) => {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const existente = carrito.find((item) => item.id === producto.id);

    if (existente) {
      existente.cantidad += producto.cantidad || 1;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
  };

  // 🧩 Render de secciones reutilizable
  const renderSection = (titulo, productos, refKey) => (
    <section className="relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg md:text-xl font-semibold text-[#3B3B3B]">
          {titulo}
        </h2>

        {/* Flechas de navegación */}
        {productos.length > 0 && (
          <div className="flex gap-2">
            <button
              onClick={() => scroll(refKey, "left")}
              className="p-2 rounded-full bg-[#E3D9C3] hover:bg-[#A0522D] hover:text-white transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll(refKey, "right")}
              className="p-2 rounded-full bg-[#E3D9C3] hover:bg-[#A0522D] hover:text-white transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {productos.length > 0 ? (
        <div
          ref={scrollRefs[refKey]}
          className="carousel-scroll flex gap-4 overflow-x-auto scroll-smooth pb-2"
        >
          {productos.map((producto) => (
            <div
              key={producto.id}
              className="flex-none w-[180px] sm:w-[220px] md:w-[240px]"
            >
              <ProductCard producto={producto} onAdd={handleAddToCart} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500 italic">
          No hay productos disponibles
        </p>
      )}
    </section>
  );

  return (
    <main className="w-full bg-[#FBF8F5] py-8 px-4 md:px-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* 🏆 Sección Más vendidos */}
        {config?.mostrar_mas_vendidos &&
          renderSection("Productos más vendidos", masVendidos, "masVendidos")}

        {/* 🛍️ Sección Ofertas */}
        {renderSection("Ofertas", ofertas, "ofertas")}
      </div>
    </main>
  );
};

export default HomeContent;





