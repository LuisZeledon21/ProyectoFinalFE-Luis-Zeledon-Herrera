import React from "react";
import "../styles/pago.css"

const Pago = ({ correo, montoTotal, evento }) => {
  return (
    <div>
      <div className="pago">
      <h3>{correo}</h3>

      <p>{montoTotal}</p>

      <p>{evento}</p>
      </div>
    </div>
  );
};

export default Pago;
