import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Package,
  ShoppingCart,
  Settings,
  BarChart2,
  LogOut,
  ChevronDown,
  Layers,
  Menu,
  X,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function NavbarAdmin() {
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const dropdownRef = useRef(null);
  const adminRef = useRef(null);

  // ================================
  // Cerrar menús al cambiar de ruta
  // ================================
  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setAdminOpen(false);
  }, [location.pathname]);

  // ================================
  // Cerrar dropdowns al hacer click fuera
  // ================================
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setDropdownOpen(false);
      }

      if (
        adminRef.current &&
        !adminRef.current.contains(e.target)
      ) {
        setAdminOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ================================
  // Activo dinámicamente según la ruta
  // ================================
  const inProductos = location.pathname.startsWith("/admin/productos");
  const inCategorias = location.pathname.startsWith("/admin/categorias");

  const productosLabel = inCategorias ? "Categorías" : "Productos";
  const productosIcon = inCategorias ? <Layers size={18} /> : <Package size={18} />;

  const menuItems = [
    { name: "Inicio", path: "/admin", icon: <Home size={18} /> },
    {
      name: productosLabel,
      icon: productosIcon,
      dropdown: true,
      subItems: [
        { name: "Productos", path: "/admin/productos", icon: <Package size={16} /> },
        { name: "Categorías", path: "/admin/categorias", icon: <Layers size={16} /> },
      ],
    },
    { name: "Pedidos", path: "/admin/pedidos", icon: <ShoppingCart size={18} /> },
    { name: "Configuración", path: "/admin/configuracion", icon: <Settings size={18} /> },
    { name: "Reportes", path: "/admin/reportes", icon: <BarChart2 size={18} /> },
  ];

  return (
    <header className="w-full bg-black text-gray-200 border-b border-neutral-800 relative z-50">
      <div className="w-full flex justify-between items-center px-3 md:px-6 py-3">

        {/* LOGO */}
        <Link to="/admin" className="flex items-center gap-2">
          <img src="/logo-sarga.svg" alt="Logo Sarga" className="w-28 object-contain" />
        </Link>

        {/* BOTÓN RESPONSIVE */}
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
              ? "flex flex-col absolute top-16 left-0 w-full bg-black border-t border-neutral-800 md:hidden"
              : "hidden md:flex"
          } md:static md:flex-row md:items-center md:space-x-6 text-sm font-medium`}
        >
          {menuItems.map((item) => (
            <div key={item.name} className="relative">
              {!item.dropdown ? (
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
              ) : (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => {
                      setDropdownOpen((prev) => !prev);
                      setAdminOpen(false);
                    }}
                    className={`flex items-center gap-1 py-2 transition ${
                      inProductos || inCategorias
                        ? "text-[#D4A017]"
                        : "text-gray-300 hover:text-[#D4A017]"
                    }`}
                  >
                    {item.icon}
                    {item.name}
                    <ChevronDown
                      size={16}
                      className={`ml-1 transform transition-transform ${
                        dropdownOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute md:top-8 left-0 bg-black border border-neutral-700 rounded-md shadow-md w-44 py-2 z-50">
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className={`flex items-center gap-2 px-3 py-2 text-sm transition ${
                            location.pathname === sub.path
                              ? "text-[#D4A017] bg-neutral-900"
                              : "text-gray-300 hover:text-[#D4A017] hover:bg-neutral-900"
                          }`}
                        >
                          {sub.icon}
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* ADMIN → SALIR */}
          <div className="relative" ref={adminRef}>
            <button
              onClick={() => {
                setAdminOpen((prev) => !prev);
                setDropdownOpen(false);
              }}
              className="flex items-center gap-1 py-2 text-gray-300 hover:text-[#D4A017] transition"
            >
              <User size={18} />
              Admin
              <ChevronDown
                size={16}
                className={`ml-1 transform transition-transform ${
                  adminOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {adminOpen && (
              <div className="absolute md:top-8 right-0 bg-black border border-neutral-700 rounded-md shadow-md w-44 py-2 z-50">
                <Link
                  to="/logout"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-neutral-900 transition"
                >
                  <LogOut size={16} />
                  Salir
                </Link>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
