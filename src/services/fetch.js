async function postDatos(obj, endpoint) {
  try {
    const peticion = await fetch(`http://localhost:3001/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(obj),
    });
    const respuesta = await peticion.json();
    console.log(respuesta);
    return respuesta;
  } catch (error) {
    console.error(error);
  }
}

async function getDatos(endpoint) {
  try {
    const peticion = await fetch(`http://localhost:3001/${endpoint}`);
    const respuesta = await peticion.json();
    console.log(respuesta);
    return respuesta;
  } catch (error) {
    console.error(error);
  }
}

async function patchDatos(endpoint, eventos, id) {
  try {
    const response = await fetch(
      `http://localhost:3001/${endpoint}/` + id + "/",
      {
        method: "PATCH",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(eventos),
      }
    );

    const consultas = await response.json();

    return consultas;
  } catch (error) {
    error.log("Error al editar evento");
  }
}

async function deleteDatos(endpoint, id) {
  try {
    const response = await fetch(
      `http://localhost:3001/${endpoint}/` + id + "/",
      {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
        },
      }
    );

    const borrarDatos = await response.json();
    return borrarDatos;
  } catch (error) {
    error.log("Error al eliminar dato");
  }
}


export { postDatos, getDatos, patchDatos, deleteDatos };
