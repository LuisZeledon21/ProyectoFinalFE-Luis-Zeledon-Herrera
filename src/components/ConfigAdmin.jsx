import React from "react";
import "../styles/ConfigAdmin.css";

function ConfigAdmin() {
  return (
    <div>
      <div className="profile-container">
        <div className="profile-header">
          BoleTicocr
          <button className="btn-edit">Editar</button>
          <button className="btn-delete">Eliminar</button>
        </div>

        <div className="profile-body">
          <div className="user-info">
            <div className="section-title">Información del Usuario</div>
            <div className="info-item">
              <span className="info-label">Nombre:</span>
              <span className="info-value">Juan Pérez</span>
            </div>
            <div className="info-item">
              <span className="info-label">Edad:</span>
              <span className="info-value">32</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email:</span>
              <span className="info-value">juan.perez@example.com</span>
            </div>
            <div className="info-item">
              <span className="info-label">Teléfono:</span>
              <span className="info-value">+34 123 456 789</span>
            </div>
            <div className="info-item">
              <span className="info-label">Dirección:</span>
              <span className="info-value">Calle Falsa 123, Madrid</span>
            </div>
          </div>
          <div className="account-details">
            <div className="section-title">Detalles de la Cuenta</div>
            <div className="info-item">
              <span className="info-label">Fecha de Registro:</span>
              <span className="info-value">10/01/2023</span>
            </div>
            <div className="info-item">
              <span className="info-label">Estado:</span>
              <span className="info-value">Activo</span>
            </div>
            <div className="info-item">
              <span className="info-label">Último Acceso:</span>
              <span className="info-value">27/09/2025 14:45</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfigAdmin;
