import "../styles/InfoPage.css";
function InfoPagina({ titulo, descripcion, enlace }) {
  return (
    <div>
      <div className="contenedor">
        <div className="cuadro-info">
          <h2>{titulo}</h2>
          <p>{descripcion}</p>
          <a href={enlace}>Leer más</a>
        </div>
      </div>
    </div>
  );
}

export default InfoPagina;
