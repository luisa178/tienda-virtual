import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import NavbarPublic from "../../components/public/NavbarPublic";
import Footer from "../../components/public/Footer";
import { Loader2, Pencil } from "lucide-react";
import ModalEditarPerfil from "../../components/perfil/ModalEditarPerfil";
import TabsCuenta from "../../components/cuenta/TabsCuenta";

const Perfil = () => {
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  const cargarPerfil = () => {
    setLoading(true);

    api
      .get("/perfil")
      .then((res) => setPerfil(res.data))
      .catch((err) => console.error("Error cargando perfil:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    cargarPerfil();
  }, []);

  return (
    <>
      <NavbarPublic />

      <div className="min-h-screen w-full bg-[#FBF8F5] py-10 px-6 flex justify-center">
        <div className="w-full max-w-4xl">

          <div className="w-full max-w-4xl">
          <h1 className="text-3xl font-semibold text-gray-800 mb-4">Mi Perfil</h1>

           <TabsCuenta />

         {/* ====================================== */}
          {/* CARD PERFIL */}
          {/* ====================================== */}

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="animate-spin text-[#A0522D]" size={40} />
            </div>
          ) : (
            <div className="bg-white p-6 rounded-xl shadow-md border border-[#DEDEDE]">

              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800">
                  Información personal
                </h2>

                <button
                  onClick={() => setOpenModal(true)}
                  className="flex items-center gap-2 bg-[#A0522D] text-white px-4 py-2 rounded-lg hover:bg-[#8d4927] transition"
                >
                  <Pencil size={18} />
                  Editar perfil
                </button>
              </div>

              {/* Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-800">

                <div>
                  <p className="text-sm text-gray-500">Nombre completo</p>
                  <p className="font-medium">{perfil?.name}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Correo</p>
                  <p className="font-medium">{perfil?.email}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Teléfono</p>
                  <p className="font-medium">{perfil?.telefono || "—"}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Documento de identidad</p>
                  <p className="font-medium">{perfil?.documento || "—"}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Dirección</p>
                  <p className="font-medium">{perfil?.direccion || "—"}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Ciudad</p>
                  <p className="font-medium">{perfil?.ciudad || "—"}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Barrio</p>
                  <p className="font-medium">{perfil?.barrio || "—"}</p>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

          </div>



          

      <Footer />

      {/* ======================= */}
      {/* MODAL EDITAR PERFIL */}
      {/* ======================= */}
      {openModal && (
        <ModalEditarPerfil
          perfil={perfil}
          onClose={() => setOpenModal(false)}
          onUpdated={cargarPerfil}
        />
      )}
    </>
  );
};

export default Perfil;
