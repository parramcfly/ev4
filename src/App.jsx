import { useEffect, useState } from "react";

import FormularioPieza from "./Componentes/FormularioPieza";
import Buscador from "./Componentes/Buscador";
import TablaPiezas from "./Componentes/TablaPiezas";
import Paginacion from "./Componentes/Paginacion";

function App() {
  const [piezas, setPiezas] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [piezaEditando, setPiezaEditando] = useState(null);
  const [paginaActual, setPaginaActual] = useState(1);

  useEffect(() => {
    const datos = JSON.parse(localStorage.getItem("piezas")) || [];
    setPiezas(datos);
  }, []);

  useEffect(() => {
    localStorage.setItem("piezas", JSON.stringify(piezas));
  }, [piezas]);

  const guardarPieza = (pieza) => {
    if (piezaEditando) {
      setPiezas(
        piezas.map((p) =>
          p.id === piezaEditando.id ? { ...pieza, id: piezaEditando.id } : p
        )
      );
      setPiezaEditando(null);
    } else {
      setPiezas([...piezas, { ...pieza, id: Date.now() }]);
    }
  };

  const eliminarPieza = (id) => {
    if (window.confirm("Eliminar registro?")) {
      setPiezas(piezas.filter((p) => p.id !== id));
    }
  };

  const filtradas = piezas.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.pais.toLowerCase().includes(busqueda.toLowerCase())
  );

  const registrosPorPagina = 5;
  const ultimo = paginaActual * registrosPorPagina;
  const primero = ultimo - registrosPorPagina;

  const registrosActuales = filtradas.slice(primero, ultimo);

  return (
  <div className="container py-4">
    <h2 className="text-center mb-4">Catalogo Numismatico</h2>

    <FormularioPieza
      guardarPieza={guardarPieza}
      piezas={piezas}
      piezaEditando={piezaEditando}
    />

    <Buscador
      busqueda={busqueda}
      setBusqueda={setBusqueda}
    />

    <TablaPiezas
      piezas={registrosActuales}
      editar={setPiezaEditando}
      eliminar={eliminarPieza}
    />

    <Paginacion
      total={filtradas.length}
      porPagina={registrosPorPagina}
      paginaActual={paginaActual}
      setPaginaActual={setPaginaActual}
    />
  </div>
);
}

export default App;