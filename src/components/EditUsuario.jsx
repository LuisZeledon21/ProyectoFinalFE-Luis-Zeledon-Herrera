import React, { useState } from "react";
import "../styles/EditUsuario.css";
import { patchDatos } from "../services/fetch.js";
import { useNavigate } from "react-router-dom";


function EditUsuario() {
  const navigate = useNavigate();

  const [infoUsuario] = useState(
    JSON.parse(localStorage.getItem("usuarioCompleto")) || []
  );
  const [emailUsuario, setEmailUsuario] = useState(infoUsuario.emailUser);
  const [passwordUsuario, setPasswordUsuario] = useState(infoUsuario.claveUser);
  const [tipoUsuario, setTipoUsuario] = useState(infoUsuario.tipoUsuario);
  const [nombreUsuario, setNombreUsuario] = useState(infoUsuario.nombreUser);
  async function EditUsuario(e) {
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

            <div className="acciones">
              <button
                type="button"
                className="btn-guardar"
                onClick={EditUsuario}
              >
                Guardar
              </button>

              <button
                type="button"
                className="btn-cancelar"
                onClick={() => navigate("/PerfilUser")}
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

export default EditUsuario;

