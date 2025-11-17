import React, { useState } from "react";
import api from "../../api/axiosClient";
import Swal from "sweetalert2";
import { X } from "lucide-react";
import SelectCustom from "../../components/admin/SelectCustom";

const ModalCambiarEstado = ({ pedido, onClose, onUpdate }) => {
  const [nuevoEstado, setNuevoEstado] = useState(pedido.estado);

  const handleSave = async () => {
    try {
      await api.put(`/admin/pedidos/${pedido.id}/estado`, { estado: nuevoEstado });
      Swal.fire({
        icon: "success",
        title: "Estado actualizado",
        text: `El pedido #${pedido.id} fue actualizado.`,
        confirmButtonColor: "#A0522D",
      });
      onUpdate();
      onClose();
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo actualizar el estado.",
        confirmButtonColor: "#A0522D",
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-80 shadow-xl relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-[#A0522D]"
        >
          <X />
        </button>
        <h2 className="text-lg font-semibold text-[#3B3B3B] mb-4">
          Cambiar Estado
        </h2>
        <SelectCustom
          label="Nuevo estado"
          options={[
            { label: "Pendiente", value: "pendiente" },
            { label: "Pagado", value: "pagado" },
            { label: "Enviado", value: "enviado" },
            { label: "Cancelado", value: "cancelado" },
          ]}
          value={nuevoEstado}
          onChange={setNuevoEstado}
          width="w-full"
        />
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="w-1/2 py-2 border border-[#A0522D] text-[#A0522D] rounded-md hover:bg-[#E3D9C3]"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="w-1/2 py-2 bg-[#A0522D] text-white rounded-md hover:bg-[#8C3F21]"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalCambiarEstado;

