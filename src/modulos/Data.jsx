import placeholderImg from './placeholder.png';

function defaultImagen(img) {
  if (img && typeof img === 'string' && img.trim().length > 0) {
    return img;
  }
  return placeholderImg;
}

export function datosAlojamientosZaragoza(data) {
  const lista = [];
  const alojamientos = data.result || [];
  for (const aloj of alojamientos) {
    lista.push({
      id: "za-aloj-" + aloj.id,
      tipo: "Alojamiento",
      nombre: aloj.title,
      direccion: aloj.streetAddress,
      ciudad: aloj.addressLocality,
      telefonos: aloj.telefonos,
      link: aloj.link,
      cp: aloj.postalCode,
      img: placeholderImg
    });
  }
  return lista;
}

export function datosRestaurantesZaragoza(data) {
  const lista = [];
  const restaurantes = data.features || [];
  for (let i = 0; i < restaurantes.length; i++) {
    const r = restaurantes[i].properties;
    lista.push({
      id: "za-rest-" + i,
      nombre: r.title,
      direccion: r.streetAddress,
      ciudad: "Zaragoza",
      telefono: r.tel,
      url: r.url,
      comentario: r.comment,
      tipo: "Restaurante",
      cp: r.postalCode,
      img: defaultImagen(r.image)
    });
  }
  return lista;
}

export function datosAlojamientosMurcia(data) {
  const lista = [];
  const alojamientos = data || [];
  for (const aloj of alojamientos) {
    lista.push({
      id: "mu-aloj-" + aloj["Código"],
      tipo: "Alojamiento",
      nombre: aloj["Nombre"],
      direccion: aloj["Dirección"],
      ciudad: aloj["Municipio"],
      telefono: aloj["Teléfono"],
      url: aloj["URL Real"],
      cp: aloj["C.P."],
      img: defaultImagen(aloj["Foto 1"]) 
    });
  }
  return lista;
}

export function datosRestaurantesMurcia(data) {
  const lista = [];
  const restaurantes = data || [];
  for (const r of restaurantes) {
    lista.push({
      id: "mu-rest-" + r["Código"],
      nombre: r["Nombre"],
      direccion: r["Dirección"],
      ciudad: r["Municipio"],
      telefono: r["Teléfono"],
      url: r["URL Real"],
      tipo: "Restaurante",
      cp: r["C.P."],
      img: defaultImagen(r["Foto 1"])
    });
  }
  return lista;
}