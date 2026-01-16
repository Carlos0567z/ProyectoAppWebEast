import { useState, useEffect } from "react";
import './Reservas.css';

export function Reservas({ volverAlInicio }) {
  const [misReservas, setMisReservas] = useState([]);

  useEffect(() => {
    const guardadas = JSON.parse(localStorage.getItem('misReservas') || '[]');
    setMisReservas(guardadas);
  }, []);

  const eliminarReserva = (id) => {
    const nuevas = misReservas.filter(r => r.id !== id);
    setMisReservas(nuevas);
    localStorage.setItem('misReservas', JSON.stringify(nuevas));
  };

  return (
    <div className="contenedor-reservas">
      <div className="cabecera-reservas">
        <button className="btn-volver" onClick={volverAlInicio}>
          ← Volver al inicio
        </button>
        <h2>Mis Reservas Guardadas</h2>
      </div>
      
      {misReservas.length === 0 ? (
        <div className="vacio">
          <p>Todavía no has reservado nada.</p>
          <p className="subtexto">Vuelve al inicio para buscar sitios.</p>
        </div>
      ) : (
        <div className="lista-reservas">
          {misReservas.map((item) => (
            <div className="item-reserva" key={item.id}>
              <img src={item.img} alt={item.nombre} />
              <div className="datos">
                <h3>{item.nombre}</h3>
                <p>{item.direccion}, {item.ciudad}</p>
                <span className="badge">{item.tipo}</span>
              </div>
              <button className="btn-eliminar" onClick={() => eliminarReserva(item.id)}>
                Cancelar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}