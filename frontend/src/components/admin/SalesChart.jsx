import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const SalesChart = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h3 className="text-lg font-semibold mb-4">
        Resumen de Ventas Semanales
      </h3>
      {data?.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="semana" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#D4A017" />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-center text-gray-500 py-10">
          No hay datos de ventas semanales
        </p>
      )}
    </div>
  );
};

export default SalesChart;
