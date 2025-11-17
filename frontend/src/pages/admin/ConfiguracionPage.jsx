import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient"; 
import ImagenPortada from "@/components/configuracion/ImagenPortada";
import ImagenLogin from "@/components/configuracion/ImagenLogin";
import PoliticasTabs from "@/components/configuracion/PoliticasTabs";
import ContactoForm from "@/components/configuracion/ContactoForm";
import SobreNosotros from "@/components/configuracion/SobreNosotros";
import OfertasYMasVendidos from "@/components/configuracion/OfertasYMasVendidos";

const ConfiguracionPage = () => {
  const [config, setConfig] = useState(null);

  // Cargar configuración inicial del backend
  useEffect(() => {
    api.get("/configuracion")
      .then((res) => {
        setConfig(res.data);
      })
      .catch((err) => {
        console.error("Error al cargar configuración:", err);
      });
  }, []);

  // Mensaje mientras carga
  if (!config)
    return (
      <p className="text-center text-gray-500 py-10">
        Cargando configuración...
      </p>
    );

  // Contenido principal
  return (
    <div className="min-h-screen bg-[#FBF8F5] p-6">
      <h1 className="text-2xl font-bold mb-6 text-[#3B3B3B]">Configuración</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* COLUMNA IZQUIERDA */}
        <div className="space-y-6">
          <ImagenPortada config={config} setConfig={setConfig} />
          <ImagenLogin config={config} setConfig={setConfig} />
          <OfertasYMasVendidos config={config} setConfig={setConfig} />
        </div>

        {/* COLUMNA DERECHA */}
        <div className="md:col-span-2 space-y-6">
          <PoliticasTabs config={config} setConfig={setConfig} />
          <ContactoForm config={config} setConfig={setConfig} />
          <SobreNosotros config={config} setConfig={setConfig} />
        </div>
      </div>
    </div>
  );
};

export default ConfiguracionPage;

