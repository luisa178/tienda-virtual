import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import NavbarPublic from "../../components/public/NavbarPublic";
import FooterPublic from "../../components/public/Footer";
import BotonVolver from "../../components/public/BotonVolver";

const PoliticaDevolucionesPage = () => {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    api
      .get("/configuracion/public")
      .then((res) => setConfig(res.data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <>
      <NavbarPublic />

      <main className="bg-[#FBF8F5] min-h-screen py-10 px-6">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md border border-[#DEDEDE]">

          <BotonVolver />

          <h1 className="text-2xl font-bold text-[#3B3B3B] mb-4">
            Política de Devoluciones
          </h1>

          <div className="text-[#3B3B3B] leading-relaxed whitespace-pre-line">
            {config?.politica_devoluciones ||
              "No se ha configurado una política de devoluciones."}
          </div>
        </div>
      </main>

      <FooterPublic />
    </>
  );
};

export default PoliticaDevolucionesPage;
