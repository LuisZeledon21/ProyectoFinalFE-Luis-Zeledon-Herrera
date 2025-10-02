import PerfilAdmin from "../components/PerfilAdmin";
import HeaderAdmin from "../components/HeaderAdmin";
import { getDatos } from "../services/fetch";
import { useState, useEffect } from "react";
import "../styles/InfoPage.css";
import InfoCard from "../components/InfoCard";
import ListaEventos from "../components/ListaEventos";
import FooterAdmin from "../components/FooterAdmin";


function HomeAdmin() {
  const [eventosDisponibles, setEventosDisponibles] = useState([]);
  const [cantidadEventos, setCantidadEventos] = useState(0);
  const [cantidadEventosActivos, setCantidadEventosActivos] = useState(0);

  useEffect(() => {
    async function traerEventos() {
      const data = await getDatos("eventos");
      setCantidadEventos(data.length);
      console.log(data.length);

      const activos = data.filter((evento) => evento.estado == "activo");
      console.log(activos);

      setEventosDisponibles(data);
      setCantidadEventosActivos(activos.length);
    }
    traerEventos();
  }, []);

  return (
    <div>
      <HeaderAdmin />  
      <div className="cont-eventos">
        <InfoCard titulo={"Eventos totales"} numero={cantidadEventos} />
        <InfoCard titulo={"Eventos Activos"} numero={cantidadEventosActivos} />
      </div>
      <ListaEventos/>
      <FooterAdmin/>
      <PerfilAdmin />
    
      
    
      
      
      
    </div>
  );
}

export default HomeAdmin;
