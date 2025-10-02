import React from "react";
import "../styles/PerfilUsuario.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getDatos, deleteDatos } from "../services/fetch";


function PerfilUser() {
  const [usuariosRegistrados, setUsuariosRegistrados] = useState([]);
  const [recarga, setRecarga] = useState(false);

  useEffect(() => {
    async function traerUsuarios() {
      const data = await getDatos("usuarios");
      const miUsuario = data.filter(
        (u) => u.id == JSON.parse(localStorage.getItem("usuarioCompleto")).id
      );
      setUsuariosRegistrados(miUsuario);
    }
    traerUsuarios();
  }, [recarga]);

  async function eliminarUsuario(id) {
    const deleteUser = await deleteDatos("usuarios", id);
    console.log(deleteUser);
    setRecarga(!recarga);
  }

  const navigate = useNavigate();

  return (
    <div>
      <header>
        <div className="logo">BoleTicocr</div>
        <nav>
          <ul>
            <li>
              <a onClick={() => navigate("/PaginaPrincipal")}>Inicio</a>
            </li>
            <li>
              <a onClick={() => navigate("/PerfilUser")}>Perfil Usuario</a>
            </li>
            <li>
              <a onClick={() => navigate("/Contacto")}>Contacto</a>
            </li>
            <li>
              <a onClick={() => navigate("/")}>Salir</a>
            </li>
          </ul>
        </nav>
      </header>

      <div className="profile-card">
        <div className="info-item">
          <span>Fecha de Registro:</span>
          <span></span>
          {usuariosRegistrados.map((usuario) => {
            return (
              <>
                <p>NOMBRE: {usuario.nombreUser}</p>
                <p>CORREO: {usuario.emailUser}</p>
                <p>
                  FECHA DE INGRESO:{" "}
                  {usuario.fechaRegistro || "SIN FECHA DE REGISTRO"}
                </p>
                <button
                  onClick={() => eliminarUsuario(usuario.id)}
                  className="delete-btn"
                >
                  Eliminar
                </button>
              </>
            );
          })}

          <button
            className="edit-btn"
            onClick={() => {
              navigate("/EditUsuario");
            }}
          >
            Editar
          </button>
        </div>
      </div>
    </div>
  );
}

export default PerfilUser;
