import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./router/ProtectedRoute";
import GuestRoute from "./router/GuestRoute";
import AdminLayout from "./layouts/AdminLayout";

// Admin
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import ProductosAdmin from "./pages/admin/ProductosAdmin";
import CategoriasAdmin from "./pages/admin/CategoriasAdmin";
import ConfiguracionPage from "./pages/admin/ConfiguracionPage";
import PedidosAdmin from "./pages/admin/PedidosAdmin";
import ReportesAdmin from "./pages/admin/ReportesAdmin";

// Público
import Home from "./pages/public/Home";
import ProductoDetalle from "./components/public/ProductoDetalle";
import CatalogoPage from "./pages/public/CatalogoPage";
import SideCart from "./components/public/SideCart";
import RecupPassword from "./pages/auth/RecuperarPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Register from "./pages/auth/Register";
import PoliticaEnviosPage from "./pages/politicas/PoliticaEnviosPage";
import PoliticaDevolucionesPage from "./pages/politicas/PoliticaDevolucionesPage";
import TerminosCondicionesPage from "./pages/politicas/TerminosCondicionesPage";

// Auth
import Login from "./pages/auth/Login";
import Logout from "./pages/auth/Logout";

// Cliente
import Checkout from "./pages/checkout/Checkout";
import MisPedidos from "./pages/Cliente/MisPedidos";
import Perfil from "./pages/Cliente/Perfil";
import Direcciones from "./pages/Cliente/Direcciones";
import Configuracion from "./pages/Cliente/Configuracion";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PÚBLICAS */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/catalogo" element={<CatalogoPage />} />
        <Route path="/sideCart" element={<SideCart />} />
        <Route path="/recuperar" element={<RecupPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/politica-envios" element={<PoliticaEnviosPage />} />
        <Route path="/politica-devoluciones" element={<PoliticaDevolucionesPage />} />
        <Route path="/terminos-condiciones" element={<TerminosCondicionesPage />} />

        {/* CLIENTE (PROTEGIDAS) */}
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/mis-pedidos" element={<ProtectedRoute><MisPedidos /></ProtectedRoute>} />
        <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
        <Route path="/direcciones" element={<ProtectedRoute><Direcciones /></ProtectedRoute>} />
        <Route path="/configuracion" element={<ProtectedRoute><Configuracion /></ProtectedRoute>} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardAdmin />} />
          <Route path="productos" element={<ProductosAdmin />} />
          <Route path="categorias" element={<CategoriasAdmin />} />
          <Route path="configuracion" element={<ConfiguracionPage />} />
          <Route path="pedidos" element={<PedidosAdmin />} />
          <Route path="reportes" element={<ReportesAdmin />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
