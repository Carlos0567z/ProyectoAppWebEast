import { useState } from "react";

export default function BusquedaControlada({ onBuscar }) {
  const [texto, setTexto] = useState("");

  const manejarCambio = (e) => {
    const nuevoTexto = e.target.value;
    setTexto(nuevoTexto);
    onBuscar(nuevoTexto);
  };

  return (
    <div className="filtroGrupo">
      Búsqueda
      <input
        type="text"
        value={texto}
        onChange={manejarCambio}
        placeholder="CP/Nombre/Calle"
      />
    </div>
  );
}