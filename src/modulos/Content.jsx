import { useState, useEffect } from "react";
import './Content.css'
import BusquedaControlada from "./BusquedaDinamica.jsx";
import { cargarDatos } from "./ConectarAPI.jsx";

export function Content() {
  const [lista, setLista] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [ciudad, setCiudad] = useState("");
  const [tipo, setTipo] = useState({ Restaurante: true, Alojamiento: true });
  const [busca, setBusca] = useState("");

  useEffect(() => {
    async function iniciar() {
      setCargando(true);
      const datos = await cargarDatos();
      setLista(datos);
      setCargando(false);
    }
    iniciar();
  }, []);  

  const guardarReserva = (item) => {
    const reservasGuardadas = JSON.parse(localStorage.getItem('misReservas') || '[]');
    
    const yaExiste = reservasGuardadas.some(r => r.id === item.id);
    
    if (yaExiste) {
      alert("Este sitio ya lo tienes reservado");
      return;
    }

    reservasGuardadas.push(item);
    
    localStorage.setItem('misReservas', JSON.stringify(reservasGuardadas));
    alert("Reserva realizada con exito");
  };

  const cambiarTipo = (e) => { setTipo({ ...tipo, [e.target.value]: !tipo[e.target.value] }); };
  const cambiarCiudad = (e) => { setCiudad(e.target.value); };
  const limpiar = () => { setCiudad(""); setTipo({ Restaurante: true, Alojamiento: true }); setBusca(""); };
  const filtrados = lista.filter((item) => {
    if (tipo[item.tipo] === false) return false;
    if (ciudad !== "" && item.ciudad !== ciudad) return false;
    if (busca !== "") {
      const texto = busca.toLowerCase();
      const n = item.nombre ? item.nombre.toLowerCase() : "";
      const d = item.direccion ? item.direccion.toLowerCase() : "";
      if (!n.includes(texto) && !d.includes(texto)) return false;
    }
    return true;
  });

  return (
    <div className="pagina-dividida">
      <aside className="panel-filtros">
        <div className="caja-filtros">
          <h2>Encuentra tu sitio</h2>
          <BusquedaControlada onBuscar={setBusca} />
          <div className="bloque-filtro">
             <h3>¿Qué buscas?</h3>
             <label className="opcion"><input type="checkbox" value="Restaurante" checked={tipo.Restaurante} onChange={cambiarTipo}/> Restaurantes</label>
             <label className="opcion"><input type="checkbox" value="Alojamiento" checked={tipo.Alojamiento} onChange={cambiarTipo}/> Alojamientos</label>
          </div>
          <div className="bloque-filtro">
            <h3>Ciudad</h3>
            <select className="input-ciudad" value={ciudad} onChange={cambiarCiudad}>
              <option value="">Cualquiera</option><option value="Zaragoza">Zaragoza</option><option value="Murcia">Murcia</option>
            </select>
          </div>
          <button className="boton-limpiar" onClick={limpiar}>Borrar filtros</button>
        </div>
      </aside>

      <main className="zona-contenido">
        {cargando ? <p className="texto-carga">Cargando...</p> : (
          <div className="rejilla-tarjetas">
            {filtrados.map((item) => (
              <div className="tarjeta" key={item.id}>
                <img src={item.img} alt={item.nombre} className="foto-tarjeta" />
                <div className="info-tarjeta">
                  <span className="etiqueta-tipo">{item.tipo}</span>
                  <h3>{item.nombre}</h3>
                  <p className="texto-ciudad">{item.ciudad}</p>
                  
                  <div className="acciones-tarjeta">
                     <button className="boton-reservar" onClick={() => guardarReserva(item)}>
                        + Reservar
                     </button>
                     
                     {(item.link || item.url) && (
                       <a href={item.link || item.url} target="_blank" className="enlace-web">Ver web</a>
                     )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}