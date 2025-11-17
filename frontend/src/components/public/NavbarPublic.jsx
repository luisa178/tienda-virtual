import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  ShoppingCart,
  LogIn,
  Menu,
  X,
  Package,
  User,
} from "lucide-react";
import api from "../../api/axiosClient";
import SideCart from "../../components/public/SideCart";

const NavbarPublic = () => {
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false); // menú responsive
  const [accountOpen, setAccountOpen] = useState(false); // menú "Mi cuenta"
  const [config, setConfig] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);
  const [openCart, setOpenCart] = useState(false);

  const navRef = useRef(null);
  const accountRef = useRef(null);

  const isAdmin = user?.rol === "admin";
  const isClient = user?.rol === "cliente";

  // ============================
  // Cargar configuración pública
  // ============================
  useEffect(() => {
    api
      .get("/configuracion/public")
      .then((res) => setConfig(res.data))
      .catch((err) =>
        console.error("Error al cargar configuración pública:", err)
      );
  }, []);

  // ============================
  // Cargar usuario + carrito
  // ============================
  useEffect(() => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    setCartCount(carrito.length);

    const userData = JSON.parse(localStorage.getItem("user"));
    setUser(userData);
  }, []);

  // ============================
  // Cerrar menú responsive al cambiar ruta
  // ============================
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // ============================
  // Cerrar "Mi cuenta" al hacer click fuera
  // ============================
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Menú para visitantes y clientes
  const publicMenu = [
    { name: "Inicio", path: "/", icon: <Home size={16} /> },
    { name: "Catálogo", path: "/catalogo", icon: <Package size={16} /> },
  ];

  return (
    <header className="w-full bg-[#111111] text-gray-200 border-b border-neutral-800 relative z-50">
      <div
        className="w-full flex justify-between items-center px-4 md:px-8 py-3"
        ref={navRef}
      >
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo-sarga.svg"
            alt={config?.nombre_tienda || "Logo Sarga"}
            className="w-28 object-contain"
          />
        </Link>

        {/* Botón responsive */}
        <button
          className="md:hidden text-gray-300 hover:text-[#D4A017] transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* NAV */}
        <nav
          className={`${
            menuOpen
              ? "flex flex-col absolute top-16 left-0 w-full bg-[#111111] border-t border-neutral-800 md:hidden"
              : "hidden md:flex"
          } md:static md:flex-row md:items-center md:space-x-6 text-sm font-medium`}
        >
          {/* LINKS PÚBLICOS */}
          {publicMenu.map((item, index) => (
            <div key={item.name} className="flex items-center gap-1">
              <Link
                to={item.path}
                className={`flex items-center gap-1 py-2 transition ${
                  location.pathname === item.path
                    ? "text-[#D4A017]"
                    : "text-gray-300 hover:text-[#D4A017]"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>

              {index < publicMenu.length - 1 && (
                <span className="hidden md:block h-4 w-[1px] bg-gray-600 mx-2"></span>
              )}
            </div>
          ))}

          {/* ⭐ CARRITO */}
          <button
            onClick={() => setOpenCart(true)}
            className="flex items-center gap-1 py-2 text-gray-300 hover:text-[#D4A017] transition"
          >
            <ShoppingCart size={16} />
            <span>({cartCount})</span>
          </button>

          {/* ⭐ USUARIO NO AUTENTICADO */}
          {!user && (
            <Link
              to="/login"
              className="flex items-center gap-1 py-2 text-gray-300 hover:text-[#D4A017] transition"
            >
              <LogIn size={16} />
              Ingresar
            </Link>
          )}

          {/* ⭐ ADMIN */}
          {isAdmin && (
            <Link
              to="/admin/dashboard"
              className="py-2 text-[#D4A017] font-semibold hover:text-white transition"
            >
              Ir al panel admin
            </Link>
          )}

          {/* ⭐ CLIENTE */}
          {isClient && (
            <div className="relative" ref={accountRef}>
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center gap-2 py-2 text-gray-300 hover:text-[#D4A017] transition"
              >
                <User size={16} />
                <span>Mi cuenta</span>
              </button>

              {/* SUBMENÚ */}
              {accountOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-[#111111] border border-neutral-700 rounded-md shadow-lg flex flex-col z-50">
                  <Link
                    to="/perfil"
                    className="px-4 py-2 text-gray-300 hover:bg-neutral-800 hover:text-[#D4A017] transition"
                  >
                    Mi perfil
                  </Link>

                  <Link
                    to="/mis-pedidos"
                    className="px-4 py-2 text-gray-300 hover:bg-neutral-800 hover:text-[#D4A017] transition"
                  >
                    Mis pedidos
                  </Link>

                  <Link
                    to="/logout"
                    className="px-4 py-2 text-gray-300 hover:bg-neutral-800 hover:text-red-400 transition"
                  >
                    Cerrar sesión
                  </Link>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>

      {/* ⭐ SIDE CART */}
      <SideCart abierto={openCart} onClose={() => setOpenCart(false)} />
    </header>
  );
};

export default NavbarPublic;
