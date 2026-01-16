import {
  datosAlojamientosZaragoza,
  datosRestaurantesZaragoza,
  datosAlojamientosMurcia,
  datosRestaurantesMurcia,
} from "./Data.jsx";

export async function cargarDatos() {
  try {
    const [resZarAloj, resZarRest, resMurAloj, resMurRest] = await Promise.all([
      fetch("https://www.zaragoza.es/sede/servicio/alojamiento.json?rows=200").then(r => r.json()),
      fetch("https://www.zaragoza.es/sede/servicio/restaurante.geojson?rows=200").then(r => r.json()),
      fetch("https://nexo.carm.es/nexo/archivos/recursos/opendata/json/Hoteles.json?rows=200").then(r => r.json()),
      fetch("https://nexo.carm.es/nexo/archivos/recursos/opendata/json/Restaurantes.json?rows=200").then(r => r.json())
    ]);

    let total = [];
    total.push(...datosAlojamientosZaragoza(resZarAloj));
    total.push(...datosRestaurantesZaragoza(resZarRest));
    total.push(...datosAlojamientosMurcia(resMurAloj));
    total.push(...datosRestaurantesMurcia(resMurRest));

    return total;

  } catch (error) {
    console.error("Algo salió mal cargando los datos:", error);
    return [];
  }
}