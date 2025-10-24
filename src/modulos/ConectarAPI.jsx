// src/services/apiFetch.js
import {
  datosAlojamientosZaragoza,
  datosRestaurantesZaragoza,
  datosAlojamientosMurcia,
  datosRestaurantesMurcia,
} from "./Data.jsx";

export async function cargarDatos() {
  let total = [];

  try {
    const res1 = await fetch("https://www.zaragoza.es/sede/servicio/alojamiento.json?rows=200");
    const data1 = await res1.json();
    total.push(...datosAlojamientosZaragoza(data1));
  } catch {
    console.log("Error al cargar alojamientos de Zaragoza");
  }

  try {
    const res2 = await fetch("https://www.zaragoza.es/sede/servicio/restaurante.geojson?rows=200");
    const data2 = await res2.json();
    total.push(...datosRestaurantesZaragoza(data2));
  } catch {
    console.log("Error al cargar restaurantes de Zaragoza");
  }

  try {
    const res3 = await fetch("https://nexo.carm.es/nexo/archivos/recursos/opendata/json/Hoteles.json?rows=200");
    const data3 = await res3.json();
    total.push(...datosAlojamientosMurcia(data3));
  } catch {
    console.log("Error al cargar alojamientos de Murcia");
  }

  try {
    const res4 = await fetch("https://nexo.carm.es/nexo/archivos/recursos/opendata/json/Restaurantes.json?rows=200");
    const data4 = await res4.json();
    total.push(...datosRestaurantesMurcia(data4));
  } catch {
    console.log("Error al cargar restaurantes de Murcia");
  }

  return total;
}
