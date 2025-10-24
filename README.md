# Eat & Rest: ProyectoAppWebEast

## 🌍 Descripción del Proyecto

**Eat & Rest** es una aplicación web (Single Page Application - SPA) desarrollada con **React** y **Vite**. Su objetivo principal es ofrecer a los usuarios una herramienta sencilla para buscar, filtrar y visualizar alojamientos y restaurantes en las ciudades de **Zaragoza** y **Murcia**, utilizando datos abiertos oficiales.

La aplicación permite una navegación fluida gracias al filtrado dinámico en la barra lateral, facilitando la planificación de estancias y comidas en ambas regiones.

## ✨ Características Principales

* **Filtro por Tipo:** Permite alternar la visualización entre **Restaurantes** y **Alojamientos**.
* **Filtro por Ciudad:** Permite restringir la búsqueda a **Zaragoza** o **Murcia**.
* **Búsqueda Dinámica:** Busca en tiempo real por el **Código Postal (CP)**, **Nombre** del establecimiento o **Calle** (Dirección).
* **Diseño Responsivo:** Interfaz clara y sidebar de filtros fijo para una mejor experiencia de usuario en distintos dispositivos.

## 🛠️ Tecnologías Utilizadas

* **Framework:** React v19
* **Build Tool:** Vite
* **Lenguaje:** JavaScript (con JSX)
* **Estilos:** CSS puro (archivos `.css` modulares)
* **Linters:** ESLint

## 🌐 Fuentes de Datos (Open Data)

La aplicación consume y procesa datos de las siguientes APIs públicas, consolidando la información de alojamientos y restaurantes de ambas ciudades:

| Ciudad | Tipo de Datos | URL del Servicio |
| :--- | :--- | :--- |
| **Zaragoza** | Alojamientos | `https://www.zaragoza.es/sede/servicio/alojamiento.json` |
| **Zaragoza** | Restaurantes | `https://www.zaragoza.es/sede/servicio/restaurante.geojson` |
| **Murcia** | Alojamientos (Hoteles) | `https://nexo.carm.es/nexo/archivos/recursos/opendata/json/Hoteles.json` |
| **Murcia** | Restaurantes | `https://nexo.carm.es/nexo/archivos/recursos/opendata/json/Restaurantes.json` |

## 🚀 Instalación y Ejecución

Asegúrate de tener **Node.js** instalado en tu sistema.

1.  **Clonar el repositorio:**

```bash
git clone [https://github.com/Carlos0567z/ProyectoAppWebEast.git](https://github.com/Carlos0567z/ProyectoAppWebEast.git)
cd ProyectoAppWebEast
```

2.  **Instalar dependencias:**

```bash
npm install
# o si usas Yarn: yarn install
```

3.  **Ejecutar el proyecto en modo desarrollo:**

```bash
npm run dev
# El proyecto se abrirá en http://localhost:5173/ (o un puerto similar)
```

## 📦 Scripts Disponibles

En el archivo `package.json` se definen los siguientes scripts para el manejo del proyecto:

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo local con Hot Module Replacement (HMR). |
| `npm run build` | Compila el proyecto para producción en la carpeta `/dist`. |
| `npm run lint` | Ejecuta ESLint para analizar el código en busca de errores. |
| `npm run preview` | Previsualiza el `build` de producción de forma local. |
