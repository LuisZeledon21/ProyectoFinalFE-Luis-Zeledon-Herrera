import React, { useEffect, useState } from "react";
import "../styles/paginaPrincipal.css";
import { getDatos } from "../services/fetch";
import { useNavigate } from "react-router-dom";

function PaginaPrincipal() {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    async function mostrarEventos() {
      const datosTraidos = await getDatos("eventos");
      setEventos(datosTraidos);
    }
    mostrarEventos();
  }, []);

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
              <a onClick={()=> navigate("/PerfilUser")}>
                Perfil Usuario
              </a>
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

      <section className="hero">
        <h1>Bienvenido a la noche</h1>
        <p>Descubre los mejores eventos nocturnos de tu ciudad</p>
        <a className="btn"  onClick={() => navigate("/VerEventos")}>
          Ver Eventos
        </a>
      </section>

      <section className="eventos">
        <h2>Eventos Destacados</h2>
        <div className="eventos-grid">
          {eventos.map((evento) => {
            return (
              <div className="evento-card">
                <h3>Evento: {evento.titulo}</h3> 
                <p>Nota: {evento.descripcion}</p> 
                <p>Fecha y Hora del evento:  <br />
                  {evento.horaEvento} - {evento.fechaEvento}
                </p> 
                <p>Lugar: {evento.lugarEvento}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default PaginaPrincipal;
