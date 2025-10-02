import React from "react";
import "../styles/Contacto.css"
import { useNavigate } from "react-router-dom";

function Contacto() {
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
      <div class="contact-container">
        <h1>Contacto</h1>
        <div class="contact-info">
          <div class="contact-item">
            <span class="emoji">📞</span>
            <span>+54 9 11 1234 5678</span>
          </div>
          <div class="contact-item">
            <span class="emoji">✉️</span>
            <span>contacto@ejemplo.com</span>
          </div>

          <div class="contact-item">
            <span class="emoji">🌐</span>
            <a href="" target="_blank">
              Facebook
            </a>
          </div>
          <div class="contact-item">
            <span class="emoji">🐦</span>
            <a href="" target="_blank">
              Twitter
            </a>
          </div>
          </div>
        </div>
      </div>
    
  );
}

export default Contacto;
