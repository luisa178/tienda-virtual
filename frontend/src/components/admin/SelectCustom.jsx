import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const SelectCustom = ({ label, options, value, onChange, width = "w-48" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Cerrar si se hace clic fuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Obtener texto actual
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className={`relative ${width}`} ref={ref}>
      {label && (
        <label className="block text-sm text-gray-700 mb-1">{label}</label>
      )}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-between w-full border border-[#A0522D] rounded-lg px-3 py-2 bg-[#FBF8F5] text-[#4B3C2E] focus:ring-2 focus:ring-[#A0522D] outline-none transition-colors duration-200 hover:border-[#8C3F21]`}
      >
        <span>{selectedOption ? selectedOption.label : "Seleccionar..."}</span>
        <ChevronDown
          size={18}
          className={`transition-transform ${
            open ? "rotate-180 text-[#8C3F21]" : "text-[#A0522D]"
          }`}
        />
      </button>

      {open && (
        <ul
          className="absolute z-10 mt-1 w-full bg-[#FBF8F5] border border-[#A0522D] rounded-lg shadow-md max-h-52 overflow-auto"
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`px-3 py-2 cursor-pointer hover:bg-[#E3D9C3] ${
                value === opt.value ? "bg-[#A0522D] text-white" : "text-[#4B3C2E]"
              }`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SelectCustom;
