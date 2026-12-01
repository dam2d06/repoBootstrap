
import "./Form.css";

function Form({ usuarios, listaSalas, listaHorarios, agregarReserva }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formulario = event.target;

    agregarReserva(
      formulario.usuario.value,
      formulario.sala.value,
      formulario.horario.value,
      formulario.motivo.value,
      formulario.fechaReserva.value
    );

    formulario.reset();
  };

  return (
    <div className = "col-12 col-md-6">
    <form onSubmit={handleSubmit}>
      <h2>Nueva reserva</h2>

      <label className="mb-3 form-label">Usuario</label>
      <select className="mb-3 form-control" id="usuario" name="usuario" required>
        <option value="">Selecciona un usuario</option>
        {usuarios.map((usuario) => (
          <option key={usuario.idUser} value={usuario.idUser}>
            {usuario.nombre} {usuario.apellido1} {usuario.apellido2}
          </option>
        ))}
      </select>

      <label className="mb-3 form-label" htmlFor="sala">Sala</label>
      <select className="mb-3 form-control" id="sala" name="sala" required>
        <option value="">Selecciona una sala</option>
        {listaSalas.map((sala) => (
          <option key={sala.idSala} value={sala.idSala}>
            {sala.descripcion} - Edificio {sala.edificio}
          </option>
        ))}
      </select>

      <label className="mb-3 form-label" htmlFor="horario">Horario</label>
      <select className="mb-3 form-control" id="horario" name="horario" required>
        <option value="">Selecciona un horario</option>
        {listaHorarios.map((horario) => (
          <option key={horario.id} value={horario.id}>
            {horario.horaInicio} - {horario.horaFin}
          </option>
        ))}
      </select>

      <label className="mb-3 form-label" htmlFor="motivo">Motivo</label>
      <input className="mb-3 form-control"
        type="text"
        id="motivo"
        name="motivo"
        required
      />

      <label className="mb-3 form-label" htmlFor="fechaReserva">Fecha de reserva</label>
      <input
        className="mb-3 form-control"
        type="date"
        id="fechaReserva"
        name="fechaReserva"
        required
      />

      <button style={{backgroundColor:"#88E788"}} className="btn btn-verde mx-auto d-grid" type="submit">Crear reserva</button>
    </form>
    </div>
  );
}

export default Form;

