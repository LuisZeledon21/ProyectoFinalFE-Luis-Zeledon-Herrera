import { useState, useEffect } from "react";
import "../styles/Estilos.css";
import { postDatos } from "../services/fetch.js";

import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Registro() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();
  const fechaActual = new Date();
  async function registroExitoso() {
    if (nombre == "" || email === "" || password === "") {
      setMensaje("Llene los espacios por favor");
      return;
    }
    if (password != confirmpassword) {
      setMensaje("Las contraseñas deben ser iguales");
      return;
    }
    const user = {
      nombreUser: nombre,
      emailUser: email,
      claveUser: password,
      tipoUsuario: "usuario",
      fechaRegistro: `${fechaActual.getDate()}/${fechaActual.getMonth()}/${fechaActual.getFullYear()}`,
    };
    const respuesta = await postDatos(user, "usuarios");
    setMensaje("Su registro de usuario fue exitoso");
    console.log(respuesta);
    navigate("/");
  }
  useEffect(() => {
    setTimeout(() => {
      setMensaje("");
    }, 1500);
  }, [mensaje]);

  return (
    <div>
      <div class="registro-container">
        <h2>Registro de Usuario</h2>
        <form class="formulario-registro">
          <label for="">Nombre completo</label>
          <input
            type="text"
            id=""
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <label for="">Correo electrónico</label>
          <input
            type="email"
            id=""
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label for="">Contraseña</label>
          <input
            type="passwo"
            id=""
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label for="">Confirmar contraseña</label>
          <input
            type="password"
            id=""
            value={confirmpassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="button" onClick={registroExitoso}>
            Registrarse
          </button>

          <Link to={"/"} style={{ color: "white", fontSize: "15px" }}>
            Ir a inicio
          </Link>
        </form>
      </div>
      <p>{mensaje}</p>
    </div>
  );
}

export default Registro;
