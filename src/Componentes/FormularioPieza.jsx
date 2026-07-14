import { useEffect, useState } from "react";

function FormularioPieza({ guardarPieza, piezas, piezaEditando }) {
const [nombre, setNombre] = useState("");
const [tipo, setTipo] = useState("");
const [pais, setPais] = useState("");
const [año, setAño] = useState("");
const [valor, setValor] = useState("");
const [estado, setEstado] = useState("");
const [error, setError] = useState("");
useEffect(() => {
    if (piezaEditando) {
    setNombre(piezaEditando.nombre);
    setTipo(piezaEditando.tipo);
    setPais(piezaEditando.pais);
    setAño(piezaEditando.año);
    setValor(piezaEditando.valor);
    setEstado(piezaEditando.estado);
    }
}, [piezaEditando]);
const limpiar = () => {
    setNombre("");
    setTipo("");
    setPais("");
    setAño("");
    setValor("");
    setEstado("");
};
const enviar = (e) => {
    e.preventDefault();
    if (!nombre || !tipo || !pais || !año || !valor || !estado) {
    setError("Complete todos los campos");
    return;
    }
    if (Number(año) > new Date().getFullYear()) {
    setError("Año invalido");
    return;
    }
    if (Number(valor) <= 0) {
    setError("Valor invalido");
    return;
    }
    const repetido = piezas.some(
    (p) =>
        p.nombre.toLowerCase() === nombre.toLowerCase() &&
        p.año === año &&
        (!piezaEditando || p.id !== piezaEditando.id)
    );
    if (repetido) {
    setError("La pieza ya existe");
    return;
    }
    guardarPieza({
    nombre,
    tipo,
    pais,
    año,
    valor,
    estado,
    });
    setError("");
    limpiar();
};

return (
    <div className="card mb-4">
    <div className="card-body">
        <form onSubmit={enviar}>
        <div className="row g-3">
            <div className="col-md-6">
            <input
                className="form-control"
                placeholder="Nombre de la pieza"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            </div>
            <div className="col-md-6">
            <select
                className="form-select"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
            >
                <option value="">Tipo</option>
                <option>Moneda</option>
                <option>Billete</option>
            </select>
            </div>
            <div className="col-md-6">
            <input
                className="form-control"
                placeholder="Pais"
                value={pais}
                onChange={(e) => setPais(e.target.value)}
            />
            </div>
            <div className="col-md-6">
            <input
                type="number"
                className="form-control"
                placeholder="Año"
                value={año}
                onChange={(e) => setAño(e.target.value)}
            />
            </div>
            <div className="col-md-6">
            <input
                type="number"
                className="form-control"
                placeholder="Valor USD"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
            />
            </div>
            <div className="col-md-6">
            <select
                className="form-select"
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
            >
                <option value="">Estado</option>
                <option>Malo</option>
                <option>Regular</option>
                <option>Bueno</option>
                <option>Excelente</option>
            </select>
            </div>
            {error && (
            <div className="col-12">
                <div className="alert alert-danger mb-0">{error}</div>
            </div>
            )}
            <div className="col-12">
            <button className="btn btn-primary w-100">
                {piezaEditando ? "Actualizar" : "Guardar"}
            </button>
            </div>
        </div>
        </form>
    </div>
    </div>
);
}

export default FormularioPieza;