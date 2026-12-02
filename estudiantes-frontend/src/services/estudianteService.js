//manejador de peticiones http
//servidor Backend
const URL = "http://127.0.0.1:5000";

//servicio 1: Peticion para consulta GET
export const  obtenerEstudiante = async () => {
    const respuesta = await fetch(`${URL}/consultatodo`);

    //wn caso de que no hay rspuesta de la peticion
    if (!respuesta.ok) {
        throw new Error("No se pudo obtener la lista de estudiantes")
    }

    return await respuesta.json();
}

//servicio 2: Peticion para guardar alumno
export const agregarEstudiante = async (nombre, carrera) => {
    const formData = new FormData(); //usamos un objeto FormData
    formData.append("txtNombre",nombre);
    formData.append("txtCarrera",carrera);

    const respuesta = await fetch(`${URL}/guardarAlumno`,{method: "POST", body: formData});
    //definimos el metodo y el formdata
     if (!respuesta.ok) {
        throw new Error("No se pudo contesto el insert");
    }
// responde con esto q viene desde el controlador 
//       return jsonify({"mensaje":"Se guardo el alumno correctamente"}),200

    return await respuesta.json();
}

//servicio 3: Peticion para eliminar alumno
export const eliminarEstudiante = async (id) => {
   const respuesta = await fetch(`${URL}/eliminarAlumno/${id}`,{method: "PUT"})
     if (!respuesta.ok) {
        throw new Error("No se pudo contesto el insert");
    }
// responde con esto q viene desde el controlador 
//       return jsonify({"mensaje":"Se guardo el alumno correctamente"}),200

    return await respuesta.json();
}



