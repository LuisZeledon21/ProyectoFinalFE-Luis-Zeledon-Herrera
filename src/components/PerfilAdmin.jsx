import React from "react";
import "../styles/Admin.css";
import HeaderAdmin from "./HeaderAdmin";
import { useNavigate } from "react-router-dom";

function PerfilAdmin() {
  const navigate = useNavigate();
  return (
    <div>
      <nav className="menu-vertical">
        <ul>
          <li>
            <a onClick={() => navigate("/")}>
              Inicio</a>
          </li>
          <li>
            <a onClick={() => navigate("/ListaUsuarios")}>
              Usuarios</a>
          </li>
        </ul>
      </nav>

      <HeaderAdmin />
    </div>
  );
}

export default PerfilAdmin;
