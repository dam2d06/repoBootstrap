
import { useState } from "react";
import MiLista from "./MiLista";
import Form from "./Formulario";
import Header from "./Header";
import Footer from "./Footer";
import imagenFondo from "./img/imagenFondo.png"

function App() {
  const [reservas, setReservas] = useState([
    {
      id: 1,
      fechaCreacion: "2026-10-12",
      fechaReserva: "2026-10-12",
      horaCreacion: "09:30:00",
      motivo: "Ejemplo de reserva",
      estado: "Reservada",
      usuario: {
        idUser: 1,
        nombre: "Jose",
        apellido1: "Priego",
        apellido2: "Pilo",
        email: "Jp@badat.es",
        rol: {
          idRol: 1,
          nombreRol: "MC",
          descripcion: "Maestro de ceremonias",
        },
      },
      sala: {
        idSala: 1,
        edificio: "A",
        descripcion: "Salon de actos",
      },
      horario: {
        id: 1,
        horaInicio: "10:00:00",
        horaFin: "12:00:00",
      },
    },
    {
      id: 2,
      fechaCreacion: "2026-10-13",
      fechaReserva: "2026-10-13",
      horaCreacion: "10:15:00",
      motivo: "Reunión de profesores",
      estado: "Reservada",
      usuario: {
        idUser: 2,
        nombre: "Maria",
        apellido1: "Gonzalez",
        apellido2: "Lopez",
        email: "maria.gonzalez@badat.es",
        rol: {
          idRol: 2,
          nombreRol: "PR",
          descripcion: "Profesor",
        },
      },
      sala: {
        idSala: 2,
        edificio: "B",
        descripcion: "Aula de reuniones",
      },
      horario: {
        id: 2,
        horaInicio: "11:00:00",
        horaFin: "12:00:00",
      },
    },
    {
      id: 3,
      fechaCreacion: "2026-10-14",
      fechaReserva: "2026-10-14",
      horaCreacion: "08:45:00",
      motivo: "Presentación de proyecto",
      estado: "Pendiente",
      usuario: {
        idUser: 3,
        nombre: "Carlos",
        apellido1: "Fernandez",
        apellido2: "Ruiz",
        email: "carlos.fernandez@badat.es",
        rol: {
          idRol: 3,
          nombreRol: "AL",
          descripcion: "Alumno",
        },
      },
      sala: {
        idSala: 3,
        edificio: "A",
        descripcion: "Gimnasio",
      },
      horario: {
        id: 3,
        horaInicio: "12:00:00",
        horaFin: "14:00:00",
      },
    },
    {
      id: 4,
      fechaCreacion: "2026-10-15",
      fechaReserva: "2026-10-15",
      horaCreacion: "12:20:00",
      motivo: "Taller de programación",
      estado: "Reservada",
      usuario: {
        idUser: 4,
        nombre: "Laura",
        apellido1: "Martinez",
        apellido2: "Sanchez",
        email: "laura.martinez@badat.es",
        rol: {
          idRol: 2,
          nombreRol: "PR",
          descripcion: "Profesor",
        },
      },
      sala: {
        idSala: 4,
        edificio: "C",
        descripcion: "Laboratorio informatico",
      },
      horario: {
        id: 4,
        horaInicio: "16:00:00",
        horaFin: "18:00:00",
      },
    },
    {
      id: 5,
      fechaCreacion: "2026-10-16",
      fechaReserva: "2026-10-16",
      horaCreacion: "09:10:00",
      motivo: "Exposición de trabajos",
      estado: "Cancelada",
      usuario: {
        idUser: 5,
        nombre: "Pedro",
        apellido1: "Ramirez",
        apellido2: "Diaz",
        email: "pedro.ramirez@badat.es",
        rol: {
          idRol: 3,
          nombreRol: "AL",
          descripcion: "Alumno",
        },
      },
      sala: {
        idSala: 5,
        edificio: "B",
        descripcion: "Aula polivalente",
      },
      horario: {
        id: 5,
        horaInicio: "09:00:00",
        horaFin: "11:00:00",
      },
    },
    {
      id: 6,
      fechaCreacion: "2026-10-17",
      fechaReserva: "2026-10-17",
      horaCreacion: "11:35:00",
      motivo: "Conferencia de ciberseguridad",
      estado: "Reservada",
      usuario: {
        idUser: 6,
        nombre: "Ana",
        apellido1: "Lopez",
        apellido2: "Martin",
        email: "ana.lopez@badat.es",
        rol: {
          idRol: 1,
          nombreRol: "MC",
          descripcion: "Maestro de ceremonias",
        },
      },
      sala: {
        idSala: 6,
        edificio: "A",
        descripcion: "Auditorio principal",
      },
      horario: {
        id: 6,
        horaInicio: "17:00:00",
        horaFin: "19:00:00",
      },
    },
    {
      id: 7,
      fechaCreacion: "2026-10-18",
      fechaReserva: "2026-10-18",
      horaCreacion: "13:00:00",
      motivo: "Reunión de coordinación",
      estado: "Pendiente",
      usuario: {
        idUser: 7,
        nombre: "David",
        apellido1: "Perez",
        apellido2: "Garcia",
        email: "david.perez@badat.es",
        rol: {
          idRol: 2,
          nombreRol: "PR",
          descripcion: "Profesor",
        },
      },
      sala: {
        idSala: 7,
        edificio: "C",
        descripcion: "Sala de trabajo en grupo",
      },
      horario: {
        id: 7,
        horaInicio: "13:00:00",
        horaFin: "15:00:00",
      },
    },
  ]);

  const [usuarios] = useState([
    {
      idUser: 1,
      nombre: "Jose",
      apellido1: "Priego",
      apellido2: "Pilo",
      email: "Jp@badat.es",
      rol: {
        idRol: 1,
        nombreRol: "MC",
        descripcion: "Maestro de ceremonias",
      },
    },
    {
      idUser: 2,
      nombre: "Maria",
      apellido1: "Gonzalez",
      apellido2: "Lopez",
      email: "maria.gonzalez@badat.es",
      rol: {
        idRol: 2,
        nombreRol: "PR",
        descripcion: "Profesor",
      },
    },
    {
      idUser: 3,
      nombre: "Carlos",
      apellido1: "Fernandez",
      apellido2: "Ruiz",
      email: "carlos.fernandez@badat.es",
      rol: {
        idRol: 3,
        nombreRol: "AL",
        descripcion: "Alumno",
      },
    },
    {
      idUser: 4,
      nombre: "Laura",
      apellido1: "Martinez",
      apellido2: "Sanchez",
      email: "laura.martinez@badat.es",
      rol: {
        idRol: 2,
        nombreRol: "PR",
        descripcion: "Profesor",
      },
    },
    {
      idUser: 5,
      nombre: "Pedro",
      apellido1: "Ramirez",
      apellido2: "Diaz",
      email: "pedro.ramirez@badat.es",
      rol: {
        idRol: 3,
        nombreRol: "AL",
        descripcion: "Alumno",
      },
    },
    {
      idUser: 6,
      nombre: "Ana",
      apellido1: "Lopez",
      apellido2: "Martin",
      email: "ana.lopez@badat.es",
      rol: {
        idRol: 1,
        nombreRol: "MC",
        descripcion: "Maestro de ceremonias",
      },
    },
    {
      idUser: 7,
      nombre: "David",
      apellido1: "Perez",
      apellido2: "Garcia",
      email: "david.perez@badat.es",
      rol: {
        idRol: 2,
        nombreRol: "PR",
        descripcion: "Profesor",
      },
    },
  ]);

  const [listaSalas] = useState([
    { idSala: 1, edificio: "A", descripcion: "Salon de actos" },
    { idSala: 2, edificio: "B", descripcion: "Aula de reuniones" },
    { idSala: 3, edificio: "A", descripcion: "Gimnasio" },
    { idSala: 4, edificio: "C", descripcion: "Laboratorio informatico" },
    { idSala: 5, edificio: "B", descripcion: "Aula polivalente" },
    { idSala: 6, edificio: "A", descripcion: "Auditorio principal" },
    { idSala: 7, edificio: "C", descripcion: "Sala de trabajo en grupo" },
  ]);

  const [listaHorarios] = useState([
    { id: 1, horaInicio: "10:00:00", horaFin: "12:00:00" },
    { id: 2, horaInicio: "11:00:00", horaFin: "12:00:00" },
    { id: 3, horaInicio: "12:00:00", horaFin: "14:00:00" },
    { id: 4, horaInicio: "16:00:00", horaFin: "18:00:00" },
    { id: 5, horaInicio: "09:00:00", horaFin: "11:00:00" },
    { id: 6, horaInicio: "17:00:00", horaFin: "19:00:00" },
    { id: 7, horaInicio: "13:00:00", horaFin: "15:00:00" },
  ]);

  const [estados] = useState([
    "Reservada",
    "Pendiente",
    "Cancelada",
  ]);

  const agregarReserva = (idUsuario, idSala, idHorario, motivo, fechaReserva) => {
    const usuarioSeleccionado = usuarios.find(
      (usuario) => 
        usuario.idUser === Number(idUsuario)
    );

    const salaSeleccionada = listaSalas.find(
      (sala) => 
        sala.idSala === Number(idSala)
    );

    const horarioSeleccionado = listaHorarios.find(
      (horario) => 
        horario.id === Number(idHorario)
    );

    const ahora = new Date();

    const fechaCreacion = ahora.toISOString().slice(0, 10);
    const horaCreacion = ahora.toLocaleTimeString("es-ES");

    const nuevaReserva = {
      id: reservas.length + 1,
      fechaCreacion: fechaCreacion,
      fechaReserva: fechaReserva,
      horaCreacion: horaCreacion,
      motivo: motivo,
      estado: estados[1],
      usuario: usuarioSeleccionado,
      sala: salaSeleccionada,
      horario: horarioSeleccionado,
    };

    setReservas([...reservas, nuevaReserva]);
  };

  return (
    <div className = "container-fluid mt-4" style={{backgroundImage:`url(${imagenFondo})`, backgroundSize : "cover", backgroundRepeat:"no-repeat"}}>
      <div className = "row">
        <Header></Header>
        <MiLista reserva={reservas} />

        <Form
          usuarios={usuarios}
          listaSalas={listaSalas}
          listaHorarios={listaHorarios}
          agregarReserva={agregarReserva}
        />
        <Footer></Footer>
      </div>
    </div>
  );
}

export default App;
