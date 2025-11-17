import { Link, useLocation } from "react-router-dom";

const TabsCuenta = () => {
  const location = useLocation();

  const tabs = [
    { label: "Perfil", path: "/perfil" },
    { label: "Direcciones", path: "/direcciones" },
    { label: "Configuración", path: "/configuracion" },
  ];

  return (
    <div className="flex gap-6 border-b border-[#DEDEDE] mb-6">
      {tabs.map((t) => {
        const active = location.pathname === t.path;

        return (
          <Link
            key={t.path}
            to={t.path}
            className={`pb-2 text-sm font-medium ${
              active
                ? "text-[#A0522D] border-b-2 border-[#A0522D]"
                : "text-gray-600 hover:text-[#A0522D]"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
};

export default TabsCuenta;
