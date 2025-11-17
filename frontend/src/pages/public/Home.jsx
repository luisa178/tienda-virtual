import React from "react";
import NavbarPublic from "../../components/public/NavbarPublic";
import HeroBanner from "../../components/public/HeroBanner";
import HomeContent from "../../components/public/HomeContent";
import Footer from "../../components/public/Footer";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F5]">
      {/* 🔹 Navbar */}
      <NavbarPublic />

      {/* 🔹 Banner principal */}
      <HeroBanner />

      {/* 🔹 Contenido dinámico (más vendidos y ofertas) */}
      <main className="flex-grow">
        <HomeContent />
      </main>

      {/* 🔹 Footer */}
      <Footer />
    </div>
  );
};

export default Home;


