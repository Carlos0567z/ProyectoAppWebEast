import { useState, useEffect } from "react";
import './Content.css'
import BusquedaControlada from "./BusquedaDinamica.jsx";
import { cargarDatos } from "./ConectarAPI.jsx";

export function Content() {
  const [ciudad, setCiudad] = useState("");
  const [tipo, setTipo] = useState({
    Restaurante: true,
    Alojamiento: true,
  });
  const [busca, setBusca] = useState("");
  const [lista, setLista] = useState([]);

  useEffect(() => {
    async function obtenerDatos() {
      const total = await cargarDatos();
      setLista(total);
    }
    obtenerDatos();
  }, []);  

  const cambiarTipo = (e) => {
    const valor = e.target.value;
    setTipo((prevTipo) => ({
      ...prevTipo,
      [valor]: !prevTipo[valor],
    }));
  };

  const cambiarCiudad = (e) => {
    setCiudad(e.target.value);
  };
  const limpiar = () => {
    setCiudad("");
    setTipo({ Restaurante: true, Alojamiento: true });
    setBusca("");
  };

  const filtrados = lista.filter((item) => {
    if (!tipo[item.tipo]) return false;
    if (ciudad !== "" && item.ciudad !== ciudad) return false;

    if (busca.trim() !== "") {
      const texto = busca.toLowerCase();
      const coincideNombre =
        item.nombre && item.nombre.toLowerCase().includes(texto);
      const coincideDireccion =
        item.direccion && item.direccion.toLowerCase().includes(texto);
      const coincideCP =
        item.cp && item.cp.toString().toLowerCase().includes(texto);
      if (!coincideNombre && !coincideDireccion && !coincideCP) return false;
    }
    return true;
  });

  return (
    <div className="mainContainer">
      <aside className="sidebarFiltros">
        <form onSubmit={(e) => e.preventDefault()}>
          <h2>Filtrar</h2>
          <BusquedaControlada onBuscar={setBusca} />
          <div className="filtroGrupo">
            <label>
              <input
                type="checkbox"
                value="Restaurante"
                checked={tipo.Restaurante}
                onChange={cambiarTipo}
              />
              Restaurantes
            </label>
            <label>
              <input
                type="checkbox"
                value="Alojamiento"
                checked={tipo.Alojamiento}
                onChange={cambiarTipo}
              />
              Alojamientos
            </label>
          </div>
          <div className="filtroGrupo">
            <label>
              Ciudad:
              <select
                className="select"
                value={ciudad}
                onChange={cambiarCiudad}
              >
                <option value="">Todas</option>
                <option value="Zaragoza">Zaragoza</option>
                <option value="Murcia">Murcia</option>
              </select>
            </label>
          </div>
          <button type="button" className="btnLimpiar" onClick={limpiar}>
            Limpiar filtros
          </button>
        </form>
      </aside>

      <main className="listadoPrincipal">
        <div className="cardsFlex">
          {filtrados.length > 0 ? (
            filtrados.map((item) => (
              <div className="card" key={item.id}>
                <div className="cardBody">
                  <img src={item.img} alt={item.nombre} className="cardImg" />
                  <h3>{item.nombre}</h3>
                  <p>{item.direccion}</p>
                  <p>{item.cp}</p>
                  <p>
                    <strong>{item.tipo}</strong> - {item.ciudad}
                  </p>
                  {(item.link || item.url) && (
                    <a href={item.link || item.url} target="_blank">
                      Ver más
                    </a>
                  )}
                  <br></br>
                  <button>+</button>
                </div>
              </div>
            ))
          ) : (
            <p>No se encontraron resultados con los filtros seleccionados.</p>
          )}
        </div>
      </main>
    </div>
  );
}
