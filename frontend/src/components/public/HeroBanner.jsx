import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient"; 

const HeroBanner = () => {
  const [config, setConfig] = useState(null);

  // 🔹 Cargar configuración pública desde backend
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await api.get("/configuracion/public");
        setConfig(res.data);
      } catch (error) {
        console.error("Error al cargar configuración:", error);
      }
    };
    fetchConfig();
  }, []);

  if (!config) {
    return (
      <section className="w-full h-[380px] md:h-[460px] bg-[#E3D9C3] flex items-center justify-center text-[#3B3B3B] text-lg">
        Cargando portada...
      </section>
    );
  }

  // 🔹 Imagen del banner
  const banner = config.banner_inicio || "/banner-placeholder.jpg";

  // 🔹 Solo el título
  const titulo = config.sobre_titulo || "Marca Colombiana";

  return (
    <section className="relative w-full h-[380px] md:h-[460px] overflow-hidden">
      <img
        src={banner}
        alt="Portada"
        className="w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-end text-white text-right px-6 md:px-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-wide">
          {titulo}
        </h1>
      </div>
    </section>
  );
};

export default HeroBanner;




