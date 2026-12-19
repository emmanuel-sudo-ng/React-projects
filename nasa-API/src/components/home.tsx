import { Link } from 'react-router-dom'
import './home.css'

export const Home = () => {
  return (
    <main className="home-container">
      
      <section className="home-hero">
        <span className="mission-badge">● NASA OPEN APIS</span>
        <h1>Centro de Exploración Espacial</h1>
        <p>
          Panel interactivo conectado en tiempo real a los servidores públicos de la NASA.
          Explora la fotografía astronómica diaria, consulta los reportes meteorológicos
          de Marte y busca en el archivo histórico multimedia.
        </p>
      </section>

    
      <section className="modules-grid">
        <Link to="/apods" className="module-card">
          <span className="module-tag">MÓDULO 01 • ASTRONOMÍA</span>
          <h2>Imagen Astronómica (APOD)</h2>
          <p>
            Filtra por rango de fechas y descubre fotografías del cosmos en alta definición
            con su explicación científica detallada.
          </p>
          <span className="module-link">Ir a APOD →</span>
        </Link>

        <Link to="/insight" className="module-card mars-module">
          <span className="module-tag mars-tag">MÓDULO 02 • PLANETA ROJO</span>
          <h2>Clima en Marte (InSight)</h2>
          <p>
            Analiza la telemetría por Sol marciano: temperaturas mínimas, máximas, presión
            atmosférica y velocidad del viento en Elysium Planitia.
          </p>
          <span className="module-link">Ver telemetría de Marte →</span>
        </Link>

        <Link to="/images" className="module-card">
          <span className="module-tag">MÓDULO 03 • ARCHIVO</span>
          <h2>Biblioteca Multimedia</h2>
          <p>
            Busca misiones históricas, nebulosas y lanzamientos filtrando entre fotografías,
            videos y grabaciones de audio oficiales.
          </p>
          <span className="module-link">Buscar en archivo →</span>
        </Link>

        <Link to="/epic" className="module-card">
          <span className="module-tag">MÓDULO 04 • EPIC</span>
          <h2>fotos tomadas por el 'Earth Polychromatic Imaging Camera'</h2>
          <p>
           Proporciona imágenes de la Tierra en todo el disco y captura perspectivas únicas de ciertos eventos astronómicos, como los tránsitos lunares.
          </p>
          <span className="module-link">Ver EPIC del dia de hoy →</span>
        </Link>
         <Link to="/neo" className="module-card mars-module">
          <span className="module-tag mars-tag">MÓDULO 05 • NeoWs</span>
          <h2>NeoWs</h2>
          <p>
NeoWs (Near Earth Object Web Service) es un servicio web RESTful para obtener información sobre asteroides cercanos a la Tierra.          </p>
          <span className="module-link">Ver EPIC del dia de hoy →</span>
        </Link>
      </section>

      <footer className="home-telemetry-bar">
        <div>
          <strong>APOD API</strong>
          <span>science.nasa.gov/wp-json</span>
        </div>
        <div>
          <strong>INSIGHT MARS</strong>
          <span>api.nasa.gov/insight_weather</span>
        </div>
        <div>
          <strong>MEDIA LIBRARY</strong>
          <span>images-api.nasa.gov</span>
        </div>
      </footer>
    </main>
  )
}