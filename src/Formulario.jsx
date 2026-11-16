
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
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>Nueva reserva</h2>

      <label htmlFor="usuario">Usuario</label>
      <select id="usuario" name="usuario" required>
        <option value="">Selecciona un usuario</option>
        {usuarios.map((usuario) => (
          <option key={usuario.idUser} value={usuario.idUser}>
            {usuario.nombre} {usuario.apellido1} {usuario.apellido2}
          </option>
        ))}
      </select>

      <label htmlFor="sala">Sala</label>
      <select id="sala" name="sala" required>
        <option value="">Selecciona una sala</option>
        {listaSalas.map((sala) => (
          <option key={sala.idSala} value={sala.idSala}>
            {sala.descripcion} - Edificio {sala.edificio}
          </option>
        ))}
      </select>

      <label htmlFor="horario">Horario</label>
      <select id="horario" name="horario" required>
        <option value="">Selecciona un horario</option>
        {listaHorarios.map((horario) => (
          <option key={horario.id} value={horario.id}>
            {horario.horaInicio} - {horario.horaFin}
          </option>
        ))}
      </select>

      <label htmlFor="motivo">Motivo</label>
      <input
        type="text"
        id="motivo"
        name="motivo"
        required
      />

      <label htmlFor="fechaReserva">Fecha de reserva</label>
      <input
        type="date"
        id="fechaReserva"
        name="fechaReserva"
        required
      />

      <button type="submit">Crear reserva</button>
    </form>
  );
}

export default Form;

