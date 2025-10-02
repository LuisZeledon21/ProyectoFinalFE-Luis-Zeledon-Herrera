import React, { useState } from "react";
import "../styles/Inicio.css";
import { getDatos } from "../services/fetch.js";
import { useNavigate } from "react-router-dom";

function InicioSesion() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [sesion, setSesion] = useState("");
  const navigate = useNavigate();

  async function registoExitoso() {
    if (email === "" || password === "") {
      setMensaje("Llene los espacios por favor");
      return;
    }

    setMensaje("Inicio exitoso");
    setSesion("");

    const usuariosRegistrados = await getDatos("usuarios");

    const validarUsuario = usuariosRegistrados.find(
      (user) =>
        user.emailUser === email &&
        user.claveUser === password &&
        user.tipoUsuario === "usuario"
    );
    const validarUsuarioAdmin = usuariosRegistrados.find(
      (user) =>
        user.emailUser === email &&
        user.claveUser === password &&
        user.tipoUsuario === "admin"
    );

    if (validarUsuario) {
      navigate("/PaginaPrincipal");
      localStorage.setItem("usuarioCompleto", JSON.stringify(validarUsuario));
      return;
    }
    if (validarUsuarioAdmin) {
      navigate("/HomeAdmin");
      localStorage.setItem(
        "usuarioCompleto",
        JSON.stringify(validarUsuarioAdmin)
      );
      return;
    }
  }

  return (
    <div>
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      
      <label for="">Correo electrónico</label>
      <input
        type="email"
        id=""
        placeholder="ejemplo@correo.com"
        className="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <label for="">Contraseña</label>
      <input
        type="password"
        id=""
        placeholder="Contraseña"
        className="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="button" onClick={registoExitoso}>
        Entrar
      </button>
      <button onClick={() => navigate("/registro")}>Ir a registro</button>

      <p>{mensaje}</p>

    </div>
    </div>
  );
}

export default InicioSesion;
