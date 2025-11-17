import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import { Link } from "react-router-dom";
import { Instagram, MessageCircle } from "lucide-react";

const FooterPublic = () => {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    api
      .get("/configuracion/public")
      .then((res) => setConfig(res.data))
      .catch((err) =>
        console.error("Error al cargar configuración del footer:", err)
      );
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-gray-200 border-t border-neutral-800 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sección 1: Sobre la tienda */}
        <div>
          <h3 className="text-lg font-semibold text-[#D4A017] mb-3">
            {config?.nombre_tienda || "Sarga"}
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            {config?.sobre_descripcion ||
              "Bienvenido a nuestra tienda. Encuentra productos únicos y disfruta una experiencia de compra especial."}
          </p>
        </div>

        {/* Sección 2: Contacto */}
        <div>
          <h3 className="text-lg font-semibold text-[#D4A017] mb-3">
            Contacto
          </h3>
          <ul className="space-y-2 text-sm text-gray-300">
            {config?.telefono_contacto && (
              <li className="flex items-center gap-2">
                <MessageCircle size={16} className="text-[#D4A017]" />
                <a
                  href={`https://wa.me/${config.telefono_contacto.replace(
                    /[^0-9]/g,
                    ""
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4A017] transition"
                >
                  {config.telefono_contacto}
                </a>
              </li>
            )}

            {config?.instagram_url && (
              <li className="flex items-center gap-2">
                <Instagram size={16} className="text-[#D4A017]" />
                <a
                  href={config.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4A017] transition"
                >
                  Instagram
                </a>
              </li>
            )}

            {config?.tiktok_url && (
              <li className="flex items-center gap-2">
                <img
                  src="/icons/tiktok.svg"
                  alt="TikTok"
                  className="w-4 h-4 text-[#D4A017]"
                />
                <a
                  href={config.tiktok_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4A017] transition"
                >
                  TikTok
                </a>
              </li>
            )}
          </ul>
        </div>

        {/* Sección 3: Políticas */}
        <div>
          <h3 className="text-lg font-semibold text-[#D4A017] mb-3">
            Políticas
          </h3>
          <ul className="space-y-2 text-sm text-gray-300">
            {config?.politica_envios && (
              <li>
                <Link
                  to="/politica-envios"
                  className="hover:text-[#D4A017] transition"
                >
                  Política de envíos
                </Link>
              </li>
            )}
            {config?.politica_devoluciones && (
              <li>
                <Link
                  to="/politica-devoluciones"
                  className="hover:text-[#D4A017] transition"
                >
                  Política de devoluciones
                </Link>
              </li>
            )}
            {config?.terminos_condiciones && (
              <li>
                <Link
                  to="/terminos-condiciones"
                  className="hover:text-[#D4A017] transition"
                >
                  Términos y condiciones
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Pie de página */}
      <div className="border-t border-neutral-800 text-center py-4 text-xs text-gray-400">
        © {year} {config?.nombre_tienda || "Sarga"} | Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default FooterPublic;
