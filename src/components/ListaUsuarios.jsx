import React, { useEffect, useState } from "react";
import "../styles/ListaUsuarios.css";
import { useNavigate } from "react-router-dom";
import { getDatos, deleteDatos } from "../services/fetch";

function ListaUsuarios() {
  const [usuariosRegistrados, setUsuariosRegistrados] = useState([]);
  const [recarga, setRecarga] = useState(false);

  useEffect(() => {
    async function traerUsuarios() {
      const data = await getDatos("usuarios");
      setUsuariosRegistrados(data);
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
      <h1>Usuarios Registrados</h1>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Fecha de Registro</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuariosRegistrados.map((usuario) => {
              return (
                <>
                  <tr>
                    <td>{usuario.nombreUser}</td>
                    <td>{usuario.emailUser}</td>
                    <td>{usuario.fechaRegistro || "SIN FECHA DE REGISTRO"}</td>
                    <td className="actions">
                      <button
                        className="edit-btn"
                        onClick={() => {
                          navigate("/EditarUsuario");
                          localStorage.setItem(
                            "usuarioCompleto",
                            JSON.stringify(usuario)
                          );
                        }}
                      >
                        Editar
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => eliminarUsuario(usuario.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                </>
              );
            })}
          </tbody>
        </table>
        <button className="volver" onClick={() => navigate("/HomeAdmin")}>Volver a inicio</button>
      </div>
    </div>
  );
}

export default ListaUsuarios;
