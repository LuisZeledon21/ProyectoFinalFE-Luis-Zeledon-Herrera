import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegistroUsuario from "../pages/RegistroUsuario";
import Login from "../pages/Login";
import HomeAdmin from "../pages/HomeAdmin";
import NuevoEvento from "../pages/NuevoEvento";
import InfoAdmin from "../pages/InfoAdmin";
import Usuarios from "../pages/Usuarios";
import EditUser from "../pages/EditUser";
import Home from "../pages/Home";
import EventosUser from "../pages/EventosUser";
import PagPago from "../pages/PagPago";
import EditarPerfil from "../pages/EditarPerfil";
import InfoContacto from "../pages/InfoContacto";



function Routing() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/registro" element={<RegistroUsuario />}></Route>
          <Route path="/" element={<Login />}></Route>
          <Route path="/HomeAdmin" element={<HomeAdmin />}></Route>
          <Route path="/CrearEvento" element={<NuevoEvento />}></Route>
          <Route path="/InfoAdmin" element={<InfoAdmin />}></Route>
          <Route path="/ListaUsuarios" element={<Usuarios />}></Route>
          <Route path="/EditarUsuario" element={<EditUser />}></Route>
          <Route path="/PaginaPrincipal" element={<Home />}></Route>
          <Route path="/VerEventos" element={<EventosUser />}></Route>
          <Route path="/PagPago" element={<PagPago />}></Route>
          <Route path="/PerfilUser" element={<EditarPerfil />}></Route>
          <Route path="/Contacto" element={<InfoContacto />}></Route>


        </Routes>
      </Router>
    </div>
  );
}

export default Routing;
