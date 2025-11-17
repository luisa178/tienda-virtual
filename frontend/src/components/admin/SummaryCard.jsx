import React from "react";
import { Card, CardContent } from "../../components/admin/card";

const SummaryCard = ({ title, value, color = "text-sarga-gold" }) => {
  return (
    <Card>
      <CardContent className="text-center py-4">
        <p className="text-gray-500">{title}</p>
        <h2 className={`text-2xl font-bold ${color}`}>{value}</h2>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;
