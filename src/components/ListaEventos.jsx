import React, { useEffect, useState } from "react";
import "../styles/ListaEventos.css";
import { getDatos } from "../services/fetch";

function ListaEventos() {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    async function traerEventos() {
      const data = await getDatos("eventos");
      setEventos(data);
    }
    traerEventos();
  }, []);

  return (
    <div>
      <div className="contenedorPrincipal">
        <h1>Eventos</h1>
      </div>
      <div className="lista-eventos">
        {eventos.map((evento) => {
          return (
            <div className="evento">
              <h3>{evento.titulo}</h3>
              <p>{evento.descripcion}</p>
              <p>
                {evento.horaEvento}  -  {evento.fechaEvento}
              </p>
              <p>{evento.lugarEvento}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ListaEventos;
