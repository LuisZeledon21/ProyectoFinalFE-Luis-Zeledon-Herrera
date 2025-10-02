import React, { useEffect, useState } from "react";
import "../styles/VerEventos.css";
import { getDatos } from "../services/fetch";
import { useNavigate } from "react-router-dom";

function VerEventos() {
  const [eventos, setEventos] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    async function traerDatos() {
      const datosEventos = await getDatos("eventos");
      setEventos(datosEventos);
    }
    traerDatos();
  }, []);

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

      <h1>Próximos Eventos</h1>

      <main className="event-grid" />

      <div className="event-card">
       
        <div className="event-content">
          {eventos.map((evento) => {
            return (
              <div
                onClick={() => {
                  navigate("/PagPago");
                  console.log("HOLA");

                  localStorage.setItem("eventoInfo", JSON.stringify(evento));
                }}
              >
                <h2 className="event-title">{evento.titulo}</h2>
                <p className="event-description">{evento.descripcion}</p>
              </div>
              
            );
          })}
        </div>
      </div>

      </div>
  );
}

export default VerEventos;
