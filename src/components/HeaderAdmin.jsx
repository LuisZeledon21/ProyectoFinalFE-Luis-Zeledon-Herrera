import "../styles/Header.css";
import { useNavigate } from "react-router-dom";

function HeaderAdmin() {
  const navigate = useNavigate();
  return (
    <div>
      <header className="header">
        <div className="logo">BoleTicocr</div>
        <form className="busqueda">
          <button type="submit" onClick={() => navigate("/CrearEvento")}>
            Crear Evento🔝
          </button>
        </form>
      </header>
    </div>
  );
}

export default HeaderAdmin;
