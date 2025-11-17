import React from "react";
import { Outlet } from "react-router-dom";
import NavbarAdmin from "../components/admin/NavbarAdmin";
import FooterAdmin from "../components/admin/FooterAdmin";

const AdminLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <NavbarAdmin />
      <main className="flex-1 bg-gray-100 min-h-[calc(100vh-120px)] block">

        <Outlet /> {/* 👈 Esto es lo que muestra DashboardAdmin */}
      </main>
      <FooterAdmin />
    </div>
  );
};

export default AdminLayout;


