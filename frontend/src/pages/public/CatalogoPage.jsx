import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";

// COMPONENTES
import NavbarPublic from "../../components/public/NavbarPublic";
import Footer from "../../components/public/Footer";
import HeroBanner from "../../components/public/HeroBanner";
import ProductCard from "../../components/public/ProductCard";
import TabsCategorias from "../../components/catalogo/TabsCategorias";

const formatoCOP = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(valor || 0);

const CatalogoPage = () => {
  const [categorias, setCategorias] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState(null);
  const [productos, setProductos] = useState([]);
  const [ordenPrecio, setOrdenPrecio] = useState("");
  const [loading, setLoading] = useState(false);

  const [cantidades, setCantidades] = useState({});

  const obtenerCantidad = (id) => cantidades[id] ?? 1;

  const cambiarCantidad = (id, delta) => {
    setCantidades((prev) => {
      const actual = prev[id] ?? 1;
      const nueva = Math.max(1, actual + delta);
      return { ...prev, [id]: nueva };
    });
  };

  // Cargar categorías
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const res = await api.get("/categorias");
        const lista = res.data.data || [];

        setCategorias(lista);

        const overoles = lista.find((c) =>
          (c.nombre || "").toLowerCase().includes("overol")
        );

        setCategoriaActiva(overoles ? overoles.id : lista[0]?.id ?? null);
      } catch (error) {
        console.error("Error cargando categorías", error);
      }
    };

    fetchCategorias();
  }, []);

  // Cargar productos
  useEffect(() => {
    if (!categoriaActiva) return;

    const fetchProductos = async () => {
      setLoading(true);

      try {
        const res = await api.get(
          `/productos-public?categoria_id=${categoriaActiva}`
        );

        let lista = res.data.data;
        if (!Array.isArray(lista)) lista = lista.data || [];

        if (ordenPrecio === "asc") {
          lista = [...lista].sort((a, b) => a.precio_venta - b.precio_venta);
        }
        if (ordenPrecio === "desc") {
          lista = [...lista].sort((a, b) => b.precio_venta - a.precio_venta);
        }

        setProductos(lista);
      } catch (error) {
        console.error("Error cargando productos", error);
      }

      setLoading(false);
    };

    fetchProductos();
  }, [categoriaActiva, ordenPrecio]);

  // Añadir al carrito
  const addToCart = (producto) => {
    const cantidadSeleccionada = obtenerCantidad(producto.id);
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const existe = carrito.find((item) => item.id === producto.id);

    if (existe) {
      existe.cantidad += cantidadSeleccionada;
    } else {
      carrito.push({ ...producto, cantidad: cantidadSeleccionada });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
  };

  const categoriaNombre =
    categorias.find((c) => c.id === categoriaActiva)?.nombre || "Productos";

  return (
    <>
      <NavbarPublic />

      {/* BANNER DINÁMICO */}
      <HeroBanner />

      <main className="bg-[#FBF8F5] py-10 px-4 md:px-10">
        <div className="max-w-7xl mx-auto">

          {/* ⭐ NUEVAS TABS IMPORTADAS */}
          <TabsCategorias
            categorias={categorias}
            categoriaActiva={categoriaActiva}
            setCategoriaActiva={setCategoriaActiva}
          />

          {/* Filtro */}
          <div className="flex items-center gap-3 mb-8">
            <span className="text-sm text-[#3B3B3B] font-medium">Filtrar</span>
            <select
              className="border border-[#A0522D] rounded-lg px-3 py-2 text-sm bg-white focus:ring-[#A0522D]"
              value={ordenPrecio}
              onChange={(e) => setOrdenPrecio(e.target.value)}
            >
              <option value="">Por precio</option>
              <option value="asc">Menor a mayor</option>
              <option value="desc">Mayor a menor</option>
            </select>
          </div>

          <h2 className="text-xl md:text-2xl font-semibold text-[#3B3B3B] mb-6">
            {categoriaNombre}
          </h2>

          {loading ? (
            <p className="text-center py-20 text-[#A0522D]">Cargando...</p>
          ) : productos.length === 0 ? (
            <p className="text-center py-20 text-gray-500">
              No hay productos en esta categoría.
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {productos.map((prod) => (
                <ProductCard
                  key={prod.id}
                  producto={prod}
                  onAdd={addToCart}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default CatalogoPage;
