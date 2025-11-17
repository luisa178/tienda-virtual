import React from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BotonVolver = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="flex items-center gap-2 text-[#A0522D] hover:text-[#8C3F21] transition font-medium mb-6"
    >
      <ArrowLeft size={18} />
      Volver
    </button>
  );
};

export default BotonVolver;
