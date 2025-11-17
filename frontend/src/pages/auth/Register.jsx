import React, { useState } from "react";
import axios from "axios";
import { User, Phone, Mail, Lock, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre_completo: "",
    telefono: "",
    email: "",
    password: "",
    password_confirmation: "",
    direccion: "",
    ciudad: "",
    barrio: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    const partes = form.nombre_completo.trim().split(" ");
    const nombre = partes.shift();
    const apellido = partes.length > 0 ? partes.join(" ") : "";

    try {
      await axios.post("http://127.0.0.1:8000/api/auth/register", {
        nombre,
        apellido,
        email: form.email,
        password: form.password,
        password_confirmation: form.password_confirmation,
        telefono: form.telefono,
        direccion: form.direccion,
        ciudad: form.ciudad,
        barrio: form.barrio,
      });

      setSuccessMsg("Cuenta creada correctamente. Ahora puedes ingresar.");
      setTimeout(() => navigate("/login"), 1500);

    } catch (error) {
      setErrorMsg(
        error.response?.data?.message ||
        "Ocurrió un error al registrar el usuario."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#FBF8F5] px-6">
      <div className="flex flex-col md:flex-row gap-12 items-center justify-center w-full max-w-6xl">

        {/* 🔸 Imagen izquierda */}
        <div className="bg-white rounded-2xl shadow-lg w-full md:w-1/2 h-[550px] flex justify-center items-center p-6">
          <img
            src="/images/login-overol.jpg"
            alt="Registro"
            className="rounded-xl object-cover w-full h-full"
          />
        </div>

        {/* 🔸 Formulario */}
        <div className="bg-white rounded-2xl shadow-lg w-full md:w-1/2 h-[550px] flex flex-col p-10 overflow-y-auto">
          
          {/* Título y subtítulo */}
          <div className="text-center mb-6">
            <h2 className="text-3xl font-semibold text-gray-800">Crear cuenta</h2>
            <p className="text-gray-600 mt-1">
              Ingresa tus datos para registrarte
            </p>
          </div>

          {errorMsg && (
            <p className="text-red-600 text-sm mb-4 text-center">{errorMsg}</p>
          )}
          {successMsg && (
            <p className="text-green-600 text-sm mb-4 text-center">{successMsg}</p>
          )}

          <form onSubmit={handleRegister} className="space-y-4">

            {/* Nombre completo */}
            <div className="flex items-center bg-gray-50 border rounded-lg px-3">
              <User className="text-gray-500 w-5 h-5" />
              <input
                type="text"
                name="nombre_completo"
                placeholder="Nombre completo"
                className="w-full bg-transparent p-3 outline-none"
                value={form.nombre_completo}
                onChange={handleChange}
                required
              />
            </div>

            {/* Teléfono */}
            <div className="flex items-center bg-gray-50 border rounded-lg px-3">
              <Phone className="text-gray-500 w-5 h-5" />
              <input
                type="text"
                name="telefono"
                placeholder="Número de celular"
                className="w-full bg-transparent p-3 outline-none"
                value={form.telefono}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="flex items-center bg-gray-50 border rounded-lg px-3">
              <Mail className="text-gray-500 w-5 h-5" />
              <input
                type="email"
                name="email"
                placeholder="Correo electrónico"
                className="w-full bg-transparent p-3 outline-none"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Contraseña */}
            <div className="flex items-center bg-gray-50 border rounded-lg px-3">
              <Lock className="text-gray-500 w-5 h-5" />
              <input
                type="password"
                name="password"
                placeholder="Contraseña"
                className="w-full bg-transparent p-3 outline-none"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* Confirmación */}
            <div className="flex items-center bg-gray-50 border rounded-lg px-3">
              <Lock className="text-gray-500 w-5 h-5" />
              <input
                type="password"
                name="password_confirmation"
                placeholder="Confirmar contraseña"
                className="w-full bg-transparent p-3 outline-none"
                value={form.password_confirmation}
                onChange={handleChange}
                required
              />
            </div>

            {/* Dirección */}
            <div className="flex items-center bg-gray-50 border rounded-lg px-3">
              <MapPin className="text-gray-500 w-5 h-5" />
              <input
                type="text"
                name="direccion"
                placeholder="Dirección"
                className="w-full bg-transparent p-3 outline-none"
                value={form.direccion}
                onChange={handleChange}
                required
              />
            </div>

            {/* Ciudad */}
            <input
              type="text"
              name="ciudad"
              placeholder="Ciudad"
              className="w-full bg-gray-50 border rounded-lg p-3 outline-none"
              value={form.ciudad}
              onChange={handleChange}
              required
            />

            {/* Barrio */}
            <input
              type="text"
              name="barrio"
              placeholder="Barrio"
              className="w-full bg-gray-50 border rounded-lg p-3 outline-none"
              value={form.barrio}
              onChange={handleChange}
              required
            />

            {/* Botón Registrar */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#A0522D] text-white py-3 rounded-lg hover:bg-[#8d4927] transition font-medium"
            >
              {loading ? "Creando cuenta..." : "CREAR CUENTA"}
            </button>

            {/* Volver */}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="w-full bg-[#F5EDE5] hover:bg-[#e8dfd6] text-[#A0522D] py-3 rounded-lg font-medium transition"
            >
              VOLVER
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
