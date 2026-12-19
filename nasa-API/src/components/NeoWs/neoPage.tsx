import { BeatLoader } from "react-spinners"
import { useNeows } from "../../hooks/useNeows"
import './neoPage.css'
export const NeoPage = () => {

const {asteroids,
   setSelectedDate, selectedDate, 
   isLoading, error, onlyHazardous
  , setOnlyHazardous
  } = useNeows()

  const hazardousCount = asteroids.filter(
    (a) => a.is_potentially_hazardous_asteroid
  ).length

  const closestAsteroid = asteroids[0]
  const closestLunar = closestAsteroid
    ? Number(closestAsteroid.close_approach_data[0]?.miss_distance.lunar).toFixed(1)
    : '-'

  const filteredAsteroids = onlyHazardous
    ? asteroids.filter((a) => a.is_potentially_hazardous_asteroid)
    : asteroids

  return (
    <main className="neows-container">
      <section className="neows-header">
        <div>
          <span className="neows-badge">● DEFENSA PLANETARIA • RADAR NEOWS</span>
          <h1>Objetos Cercanos a la Tierra</h1>
          <p>
            Monitoreo diario de asteroides y cometas cuya órbita los aproxima a nuestro
            planeta.
          </p>
        </div>

        <div className="neows-controls">
          <div className="control-group">
            <label htmlFor="neo-date">Fecha de observación</label>
            <input
              id="neo-date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <button
            type="button"
            className={`hazard-toggle ${onlyHazardous ? 'active' : ''}`}
            onClick={() => setOnlyHazardous((prev) => !prev)}
          >
            {onlyHazardous ? 'Mostrando solo alertas' : 'Filtrar peligrosos'}
          </button>
        </div>
      </section>

      {!isLoading && !error && (
        <section className="neows-kpis">
          <div className="kpi-card">
            <span>OBJETOS DETECTADOS</span>
            <strong>{asteroids.length}</strong>
          </div>
          <div className={`kpi-card ${hazardousCount > 0 ? 'kpi-alert' : ''}`}>
            <span>POTENCIALMENTE PELIGROSOS</span>
            <strong>{hazardousCount}</strong>
          </div>
          <div className="kpi-card">
            <span>APROXIMACIÓN MÁS CERCANA</span>
            <strong>{closestLunar} LD</strong>
            <small>Distancias Lunares</small>
          </div>
        </section>
      )}

      {isLoading ? (
        <div className="loader-center">
          <BeatLoader color="#f97316" />
        </div>
      ) : error ? (
        <p className="neows-empty">{error}</p>
      ) : filteredAsteroids.length === 0 ? (
        <p className="neows-empty">
          No hay asteroides bajo este filtro para el {selectedDate}.
        </p>
      ) : (
        <div className="telemetry-table-wrapper">
          <table className="telemetry-table">
            <thead>
              <tr>
                <th>Objeto / Designación</th>
                <th>Diámetro Est. (m)</th>
                <th>Velocidad Relativa</th>
                <th>Distancia Mínima</th>
                <th>Estado Orbital</th>
              </tr>
            </thead>
            <tbody>
              {filteredAsteroids.map((neo) => {
                const approach = neo.close_approach_data[0]
                const minDiam = Math.round(
                  neo.estimated_diameter.meters.estimated_diameter_min
                )
                const maxDiam = Math.round(
                  neo.estimated_diameter.meters.estimated_diameter_max
                )
                const velocity = Math.round(
                  Number(approach?.relative_velocity.kilometers_per_hour || 0)
                ).toLocaleString()
                const distanceKm = Math.round(
                  Number(approach?.miss_distance.kilometers || 0)
                ).toLocaleString()
                const lunarDist = Number(
                  approach?.miss_distance.lunar || 0
                ).toFixed(1)

                return (
                  <tr
                    key={neo.id}
                    className={
                      neo.is_potentially_hazardous_asteroid ? 'row-hazardous' : ''
                    }
                  >
                    <td className="neo-name">
                      <a
                        href={neo.nasa_jpl_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Ver órbita 3D en NASA JPL"
                      >
                        {neo.name.replace(/[()]/g, '')} ↗
                      </a>
                      <span>ID: {neo.id}</span>
                    </td>

                    <td className="mono-cell">
                      {minDiam} – {maxDiam} m
                    </td>

                    <td className="mono-cell">{velocity} km/h</td>

                    <td className="mono-cell">
                      <strong>{distanceKm} km</strong>
                      <span className="sub-metric">{lunarDist} dist. lunares</span>
                    </td>

                    <td>
                      {neo.is_potentially_hazardous_asteroid ? (
                        <span className="status-badge danger">● ALERTA NEO</span>
                      ) : (
                        <span className="status-badge safe">● ÓRBITA SEGURA</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
    
}