import React from "react";

const CategoryTabs = ({ categorias, activa, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center mt-6 mb-8">
      {categorias.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
            activa === cat.id
              ? "bg-[#E3D9C3] text-[#A0522D] border-[#A0522D]"
              : "bg-[#FBF8F5] text-[#3B3B3B] border-[#DEDEDE] hover:bg-[#E3D9C3]"
          }`}
        >
          {cat.nombre}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
