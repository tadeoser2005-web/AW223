import Estudiantes from "./components/Etudiantes";
import "./App.css";
import { useState, useEffect } from "react";
import { obtenerEstudiante, agregarEstudiante, eliminarEstudiante} from "./services/estudianteService";
//importamos las funciones de services 
export default function App() {

const [estudiantes,setEstudiantes] = useState([]);
const [nombre,setNombre] = useState("");
const [carrera,setCarrera] = useState("");


//manejador de eventos y va a ir para el boton de agregar 
const cargaEstudiantes = async () => {
  try {
    const datos = await obtenerEstudiante();
    setEstudiantes(datos);
  } catch (error) {
    console.log(error);
  }
};


useEffect (() => {cargaEstudiantes(),[]});

//manejador de envio al formulario 
const handlerAgregar = async (e) => {
  e.preventDefault(); //permite decirle al form q no quieres q sea administrado como html, y lo manejemos con js

  if (!nombre.trim() || !carrera.trim()) {
    alert("Faltan campos por llenar");
    return;
  } 

  try {
    await agregarEstudiante(nombre,carrera); //nombre y carrear son los del hook
    setNombre("");
    setCarrera("");
    cargaEstudiantes(); //llamamos a la funcion para que se actualice la lista de estudiantes
    } catch (error) {
    console.log("Inserto fallido", error);
  }
};

const handlerEliminar = async (estudiante) => {
  const confirmar = window.confirm(`Deseas eliminar al estudiante ${estudiante.nombre}?`);
  if (!confirmar) return;

  try {
    await eliminarEstudiante(estudiante.id);
    cargaEstudiantes(); //hacemos el refresh
  } catch (error) {
    console.log("Error al eliminar", error)
  }
}

  return (
    <main className="contenedor">
      <h1>Listado de estudiantes</h1>
      <form onSubmit={handlerAgregar}> 
        <input type="text" 
        placeholder="Escribe tu nombre" 
         value={nombre}
         onChange={(e) => setNombre(e.target.value)} //el target value es el valor del input, osea el nombre del hook
         />
        <input type="text" 
        placeholder="Ingresa tu carrera" 
        value={carrera}
        onChange={(e) => setCarrera(e.target.value)}
        />

        {/* los botones van tipo submit */}
        <button type="submit">Agregar</button>

      </form>
      <h2>Estudiantes registrados</h2>
      <ul>
        {estudiantes.map((estudiante) => (

          <Estudiantes
            key={estudiante.id}
            estudiante={estudiante}
            onEliminar={handlerEliminar}
          />
        ))
        }
      </ul>
      <p> Total de estudiantes: {estudiantes.length} </p>

    </main>
  );
}