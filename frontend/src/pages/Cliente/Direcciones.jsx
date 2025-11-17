import React, { useEffect, useState } from "react";
import api from "../../api/axiosClient";
import NavbarPublic from "../../components/public/NavbarPublic";
import Footer from "../../components/public/Footer";
import TabsCuenta from "../../components/cuenta/TabsCuenta";
import { Plus, Loader2, MapPin, Pencil, Trash } from "lucide-react";
import ModalCrearDireccion from "../../components/direcciones/ModalCrearDireccion";
import ModalEditarDireccion from "../../components/direcciones/ModalEditarDireccion";
import ModalEliminarDireccion from "../../components/direcciones/ModalEliminarDireccion";

const Direcciones = () => {
  const [direcciones, setDirecciones] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openCrear, setOpenCrear] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteData, setDeleteData] = useState(null);
    

  const cargarDirecciones = () => {
  setLoading(true);

  api
    .get("/direcciones")
    .then((res) => {
      console.log("Direcciones recibidas:", res.data); 
      setDirecciones(res.data.data); 
    })
    .catch((err) => {
      console.error("Error cargando direcciones:", err);
    })
    .finally(() => setLoading(false));
};


  useEffect(() => {
    cargarDirecciones();
  }, []);

  return (
    <>
      <NavbarPublic />

      <div className="min-h-screen w-full bg-[#FBF8F5] py-10 px-6 flex justify-center">
        <div className="w-full max-w-4xl">

          <h1 className="text-3xl font-semibold text-gray-800 mb-4">Mis Direcciones</h1>

          <TabsCuenta />

          <div className="flex justify-end mb-4">
            <button
              onClick={() => setOpenCrear(true)}
              className="flex items-center gap-2 bg-[#A0522D] text-white px-4 py-2 rounded-lg hover:bg-[#8d4927] transition"
            >
              <Plus size={18} />
              Nueva dirección
            </button>
          </div>

          {/* LISTADO */}
          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="animate-spin text-[#A0522D]" size={40} />
            </div>
          ) : direcciones.length === 0 ? (
            <div className="bg-white p-8 rounded-xl shadow-md border text-center">
              <MapPin size={40} className="mx-auto mb-2 text-gray-500" />
              <p className="text-gray-600">Aún no tienes direcciones registradas.</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {direcciones.map((dir) => (
                <div
                  key={dir.id}
                  className="bg-white p-6 border border-[#DEDEDE] rounded-xl shadow-sm"
                >
                  <p className="font-semibold text-lg">{dir.nombre}</p>

                  <p className="text-gray-700">{dir.direccion}</p>
                  <p className="text-gray-700">{dir.barrio}, {dir.ciudad}</p>
                  <p className="text-sm">Barrio: {dir.barrio}</p>
                  <p className="text-gray-700">Tel: {dir.telefono}</p>

                  <div className="flex gap-3 mt-4">

                    <button
                      onClick={() => setEditData(dir)}
                      className="flex items-center gap-1 text-[#A0522D] hover:underline"
                    >
                      <Pencil size={16} />
                      Editar
                    </button>

                    <button
                      onClick={() => setDeleteData(dir)}
                      className="flex items-center gap-1 text-red-600 hover:underline"
                    >
                       <Trash size={16} />
                        Eliminar
                       </button>


                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />

      {/* MODALES */}
      {openCrear && (
        <ModalCrearDireccion
          onClose={() => setOpenCrear(false)}
          onCreated={cargarDirecciones}
        />
      )}

      {editData && (
        <ModalEditarDireccion
          direccion={editData}
          onClose={() => setEditData(null)}
          onUpdated={cargarDirecciones}
        />
      )}
      {deleteData && (
        <ModalEliminarDireccion
        direccion={deleteData}
        onClose={() => setDeleteData(null)}
        onDeleted={cargarDirecciones}
        />
)}

    </>
  );
};

export default Direcciones;
