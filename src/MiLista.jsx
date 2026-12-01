
import "./MiLista.css";

export default function MiLista({ reserva }) {
    return (
        <div className="w-50 table-responsive">
            <table className="table table-bordered table-sm">
                <caption>Lista de reservas</caption>
                <thead className="table-dark">
                    <tr>
                        <th>ID Reserva</th>
                        <th>Usuario</th>
                        <th>Espacio</th>
                        <th>Fecha</th>
                        <th>Hora inicio</th>
                        <th>Hora final</th>
                        <th>Motivo</th>
                        <th>Estado</th>
                    </tr>
                </thead>

                <tbody className="table-light">
                    {reserva.map((r) => (
                        <tr key={r.id}>
                            <td>{r.id}</td>
                            <td>{r.usuario.email}</td>
                            <td>{r.sala.descripcion}</td>
                            <td>{r.fechaCreacion}</td>
                            <td>{r.horario.horaInicio}</td>
                            <td>{r.horario.horaFin}</td>
                            <td>{r.motivo}</td>
                            <td>{r.estado}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
