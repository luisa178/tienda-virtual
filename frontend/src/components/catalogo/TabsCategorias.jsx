import React from "react";

const TabsCategorias = ({ categorias, categoriaActiva, setCategoriaActiva }) => {
  return (
    <div className="flex flex-wrap gap-2 border-b border-[#E3D9C3] mb-6">

      {categorias.map((cat) => {
        const active = categoriaActiva === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => setCategoriaActiva(cat.id)}
            className={`
              px-4 py-2 text-sm font-medium rounded-t-lg transition
              ${active 
                ? "bg-[#A0522D] text-white border-b-2 border-[#A0522D]" 
                : "text-[#3B3B3B] hover:text-[#A0522D]"
              }
            `}
          >
            {cat.nombre}
          </button>
        );
      })}

    </div>
  );
};

export default TabsCategorias;
