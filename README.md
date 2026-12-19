# 🚀 Proyectos de React usando fetching, react router, Zustand, vite y mas... 

---
## [Proyecto #1 nasa-API](./nasa-API)
- Dashboard interactivos, busquedas etc...construido con **React**, **TypeScript** y **Vite**, consumiendo múltiples APIs oficiales de la NASA en tiempo real.

### ✨ Módulos incluidos

- **APOD (Astronomy Picture of the Day):** Galería astronómica con filtro por rango de fechas, paginación numérica dinámica (`X-WP-TotalPages`) y vista de detalle.
- **EPIC (Observatorio Terrestre):** Visualizador de disco completo de la Tierra desde el satélite DSCOVR (Punto Lagrange L1) con selector de fecha, telemetría orbital y precarga de imágenes en segundo plano para transiciones fluidas.
- **NeoWs (Radar de Defensa Planetaria):** Tabla de telemetría de asteroides cercanos a la Tierra ordenados por proximidad, métricas KPI del día, filtro de objetos potencialmente peligrosos  y enlaces directos al simulador orbital 3D de NASA JPL.
- **Biblioteca Multimedia:** Buscador con *debounce* para imágenes, videos y audios del archivo oficial de la NASA, con carga bajo demanda (*lazy loading*) de archivos `.mp4` y `.mp3`.

### 🛠️ Tecnologías y arquitectura

- **React 18+ / TypeScript / Vite**
- **React Router DOM** con code splitting
- **Custom Hooks** 
- **Optimización de imágenes** vía `wsrv.nl`
- Diseño responsivo en modo oscuro con estética de centro de control de la NASA y tipografía monoespaciada para datos numéricos.

### Ejecucion
### ▶️ Cómo ejecutar este proyecto

1. Entra a la carpeta del proyecto:
   ```bash
   cd nasa-API
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Crea un archivo `.env` dentro de esa carpeta con tu API Key de la NASA (gratis en [api.nasa.gov](https://api.nasa.gov)):
   ```env
   VITE_NASA_API_KEY=tu_api_key_aqui
   ```

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

---
## [Proyecto #2 Fetching de Datos](./fetching-datos)
### Crea una tabla de usuarios usando la API de [randomuser](https://randomuser.me/) usando estados filtros etc. (No necesitas una API key)

### 🛠️ Tecnologías y arquitectura
- **React 18+ / TypeScript / Vite**

### como en los demás proyectos solo es necesario que instales las dependencias y despues inicia el servidor de desarrollo




# ⚙️ Configuración local

1. Clona el repositorio:
   ```bash
   git clone [https://github.com/emmanuel-sudo-ng/React-projects](https://github.com/emmanuel-sudo-ng/React-projects.git)
   cd React-projects
