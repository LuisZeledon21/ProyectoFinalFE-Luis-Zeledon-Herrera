import React, { useState } from "react";
import "../styles/EditarUsuario.css";
import { patchDatos } from "../services/fetch.js";
import { Navigate, useNavigate } from "react-router-dom";

function EditarUsuario() {
  const navigate = useNavigate();

  const [infoUsuario] = useState(
    JSON.parse(localStorage.getItem("usuarioCompleto")) || []
  );
  const [emailUsuario, setEmailUsuario] = useState(infoUsuario.emailUser);
  const [passwordUsuario, setPasswordUsuario] = useState(infoUsuario.claveUser);
  const [tipoUsuario, setTipoUsuario] = useState(infoUsuario.tipoUsuario);
  const [nombreUsuario, setNombreUsuario] = useState(infoUsuario.nombreUser);
  async function EditarUsuario(e) {
    e.preventDefault();
    const ObjUser = {
      nombre: nombreUsuario,
      emailUser: emailUsuario,
      password: passwordUsuario,
      estado: tipoUsuario,
    };
    await patchDatos("usuarios", ObjUser, infoUsuario.id);
  }

  return (
    <div>
      <div className="modal-editar-usuario">
        <div className="formulario">
          <h2>Editar Usuario</h2>
          <form>
            <label for="nombre">Nombre</label>
            <input
              type="text"
              placeholder="Nombre completo"
              value={nombreUsuario}
              onChange={(e) => setNombreUsuario(e.target.value)}
            />

            <label for="correo">Email</label>
            <input
              type="email"
              value={emailUsuario}
              placeholder="ejemplo@correo.com"
              onChange={(e) => setEmailUsuario(e.target.value)}
            />

            <label for="telefono">Passsword</label>
            <input
              type="password"
              value={passwordUsuario}
              placeholder="Contraseña"
              onChange={(e) => setPasswordUsuario(e.target.value)}
            />

            <label for="tipoUsuario">Tipo usuario</label>
            <input
              type="text"
              placeholder="Estado"
              value={tipoUsuario}
              onChange={(e) => setTipoUsuario(e.target.value)}
            />

            <div className="acciones">
              <button
                type="button"
                className="btn-guardar"
                onClick={EditarUsuario}
              >
                Guardar
              </button>

              <button
                type="button"
                className="btn-cancelar"
                onClick={() => navigate("/HomeAdmin")}
              >
                Volver a Inicio
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditarUsuario;
