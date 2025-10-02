import { useState } from "react";
import Pago from "../components/Pago";
import { postDatos } from "../services/fetch";
import "../styles/pago.css"
import { useNavigate } from "react-router-dom";

const PagPago = () => {
  const [boleto] = useState(
    JSON.parse(localStorage.getItem("eventoInfo") || [])
  );
  const [usuario] = useState(
    JSON.parse(localStorage.getItem("usuarioCompleto") || [])
  );

  async function completarPago() {
    const objPago = {
      evento: boleto,
      idUsuario: usuario.id,
    };
    await postDatos(objPago, "pagos");
  }

  const navigate = useNavigate();
  return (
    <div>
      <Pago
        correo={usuario.emailUser}
        montoTotal={boleto.monto || "GRATIS"}
        evento={boleto.titulo + " " + boleto.lugarEvento}
      />

      <button className="btn-pago" onClick={completarPago}>Completar</button>
      <button className="btn-pago" onClick={() => navigate("/VerEventos")}>Volver</button>

    </div>
  );
};

export default PagPago;
