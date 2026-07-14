function TablaPiezas({ piezas, editar, eliminar }) {
return (
    <div className="table-responsive">
    <table className="table table-bordered table-striped">
        <thead>
        <tr>
            <th>Nombre</th>
            <th>Tipo</th>
            <th>Pais</th>
            <th>Año</th>
            <th>Valor</th>
            <th>Estado</th>
            <th>Acciones</th>
        </tr>
        </thead>
        <tbody>
        {piezas.length > 0 ? (
            piezas.map((pieza) => (
            <tr key={pieza.id}>
                <td>{pieza.nombre}</td>
                <td>{pieza.tipo}</td>
                <td>{pieza.pais}</td>
                <td>{pieza.año}</td>
                <td>${pieza.valor}</td>
                <td>{pieza.estado}</td>
                <td>
                <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => editar(pieza)}
                >
                    Editar
                </button>
                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => eliminar(pieza.id)}
                >
                    Eliminar
                </button>
                </td>
            </tr>
            ))
        ):
        (
            <tr>
            <td colSpan="7" className="text-center">
                Sin registros
            </td>
            </tr>
        )}
        </tbody>
    </table>
    </div>
);
}

export default TablaPiezas;