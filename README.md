# 🚀 usando la API de la nasa para un proyecto de ract
Dashboard interactivos, busquedas etc...construido con **React**, **TypeScript** y **Vite**, consumiendo múltiples APIs oficiales de la NASA en tiempo real.

## ✨ Módulos incluidos

- **APOD (Astronomy Picture of the Day):** Galería astronómica con filtro por rango de fechas, paginación numérica dinámica (`X-WP-TotalPages`) y vista de detalle.
- **EPIC (Observatorio Terrestre):** Visualizador de disco completo de la Tierra desde el satélite DSCOVR (Punto Lagrange L1) con selector de fecha, telemetría orbital y precarga de imágenes en segundo plano para transiciones fluidas.
- **NeoWs (Radar de Defensa Planetaria):** Tabla de telemetría de asteroides cercanos a la Tierra ordenados por proximidad, métricas KPI del día, filtro de objetos potencialmente peligrosos (`ALERTA NEO`) y enlaces directos al simulador orbital 3D de NASA JPL.
- **Biblioteca Multimedia:** Buscador con *debounce* para imágenes, videos y audios del archivo oficial de la NASA, con carga bajo demanda (*lazy loading*) de archivos `.mp4` y `.mp3`.

## 🛠️ Tecnologías y arquitectura

- **React 18+ / TypeScript / Vite**
- **React Router DOM** con *code splitting* (`React.lazy` + `Suspense`)
- **Custom Hooks** (`useNasaMedia`, `useMediaAsset`, `useDebounce`) con cancelación de peticiones mediante `AbortController`
- **Optimización de imágenes** vía `wsrv.nl` (conversión a WebP y redimensionamiento al vuelo)
- Diseño responsivo en modo oscuro con estética de centro de control y tipografía monoespaciada para datos numéricos.

## ⚙️ Configuración local

1. Clona el repositorio:
   ```bash
   git clone [https://github.com/emmanuel-sudo-ng/React-projects](https://github.com/emmanuel-sudo-ng/React-projects.git)
   cd React-projects
