import React, { useState } from "react";
import { Calendar, XCircle } from "lucide-react";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

/**
 * 📅 Componente de rango de fechas reutilizable
 * - Mismo diseño beige/marrón que PedidosAdmin
 * - Incluye botón aplicar y cerrar
 */
const DatePickerCustom = ({ label = "Rango de fechas", onChange }) => {
  const [mostrarCalendario, setMostrarCalendario] = useState(false);
  const [rangoFechas, setRangoFechas] = useState([
    { startDate: null, endDate: null, key: "selection" },
  ]);

  const aplicarRango = () => {
    setMostrarCalendario(false);
    if (onChange) onChange(rangoFechas[0]);
  };

  const limpiarRango = () => {
    setRangoFechas([{ startDate: null, endDate: null, key: "selection" }]);
    if (onChange) onChange(null);
  };

  return (
    <div className="relative w-56">
      <label className="text-sm text-[#3B3B3B] mb-1 block">{label}</label>
      <button
        onClick={() => setMostrarCalendario(!mostrarCalendario)}
        className="flex items-center gap-2 border border-[#A0522D] bg-[#FBF8F5] px-3 rounded-lg shadow-sm text-[#4B3C2E] hover:border-[#8C3F21] h-[42px] w-full"
      >
        <Calendar size={16} className="text-[#A0522D]" />
        <span className="text-sm truncate">
          {rangoFechas[0].startDate
            ? `${format(rangoFechas[0].startDate, "dd/MM/yyyy")} - ${format(
                rangoFechas[0].endDate || rangoFechas[0].startDate,
                "dd/MM/yyyy"
              )}`
            : "Seleccionar rango"}
        </span>
      </button>

      {mostrarCalendario && (
        <div className="absolute top-[110%] left-0 z-50 bg-white rounded-xl shadow-lg p-3 border border-[#DEDEDE] animate-fadeIn">
          <DateRange
            editableDateInputs={true}
            onChange={(item) => setRangoFechas([item.selection])}
            moveRangeOnFirstSelection={false}
            ranges={rangoFechas}
            rangeColors={["#A0522D"]}
            color="#A0522D"
            showMonthAndYearPickers={true}
          />

          <div className="flex justify-between items-center mt-2">
            <button
              onClick={limpiarRango}
              className="flex items-center gap-2 text-[#A0522D] border border-[#A0522D] px-3 py-1 rounded-md text-sm hover:bg-[#E3D9C3]"
            >
              <XCircle size={14} />
              Limpiar
            </button>

            <button
              onClick={aplicarRango}
              className="bg-[#A0522D] text-white px-4 py-1 rounded-md text-sm hover:bg-[#8C3F21]"
            >
              Aplicar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePickerCustom;

