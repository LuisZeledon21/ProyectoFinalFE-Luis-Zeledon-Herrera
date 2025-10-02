import React, { useState } from "react";
import "../styles/CrearEvento.css";
import { postDatos } from "../services/fetch";
import { Navigate, useNavigate } from "react-router-dom";
// Asegúrate de enlazar los estilos

function CrearEvento() {
  const navigate = useNavigate();

  const [nombreEvento, setNombreEvento] = useState("");
  const [fechaEvento, setFechaEvento] = useState("");
  const [horaEvento, setHoraEvento] = useState("");
  const [lugarEvento, setLugarEvento] = useState("");
  const [descripcionEvento, setDescripcionEvento] = useState("");


  async function agregarEvento() {
    const objEvento = {
      titulo: nombreEvento,
      descripcion: descripcionEvento,
      fechaEvento: fechaEvento,
      horaEvento: horaEvento,
      lugarEvento: lugarEvento,
      estado: "activo",
    };
    await postDatos(objEvento, "eventos");
  }
  return (
    <div className="formulario-contenedor">
      <h2>Agregar Evento</h2>
      <form className="formulario-evento">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre del evento"
          onChange={(e) => setNombreEvento(e.target.value)}
        />
        <input
          type="date"
          name="fecha"
          onChange={(e) => setFechaEvento(e.target.value)}
        />
        <input
          type="time"
          name="hora"
          onChange={(e) => setHoraEvento(e.target.value)}
        />
        <input
          type="text"
          name="lugar"
          placeholder="Lugar"
          onChange={(e) => setLugarEvento(e.target.value)}
        />
        <textarea
          name="descripcion"
          placeholder="Descripción"
          onChange={(e) => setDescripcionEvento(e.target.value)}
        />
        <button onClick={agregarEvento} type="button">
          Guardar Evento
        </button>
        <button onClick={()=> navigate ("/HomeAdmin")} type="button">
          Volver a Inicio
        </button>
      </form>
    </div>
  );
}

export default CrearEvento;
