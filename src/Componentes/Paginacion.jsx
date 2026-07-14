function Paginacion({
total,
porPagina,
paginaActual,
setPaginaActual,
}) {
const paginas = [];

for (
    let i = 1; i <= Math.ceil(total / porPagina); i++)
    {
    paginas.push(i);
    }

return (
    <nav>
    <ul className="pagination justify-content-center mt-3">
        {paginas.map((pagina) => (
        <li key={pagina}className={`page-item ${paginaActual === pagina ? "active" : ""}`}>
            <button className="page-link"onClick={() => setPaginaActual(pagina)}>{pagina}</button>
        </li>
        ))}

    </ul>
    </nav>
);
}

export default Paginacion;