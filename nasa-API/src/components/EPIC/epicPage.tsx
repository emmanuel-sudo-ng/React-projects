import { BeatLoader } from "react-spinners"
import './epicPage.css'
import { useEpic } from "../../hooks/useEpic"
export const EpicPage = () => {

  const {isLoading, images, error,
    isImageLoading, selectedDate, 
    activeIndex, setSelectedDate,
  buildEpicImageUrl, setActiveIndex,
  setIsImageLoading} = useEpic()

  const currentItem = images[activeIndex]

  return (
    <main className="epic-container">
      {/* === CABECERA Y SELECTOR DE FECHA === */}
      <section className="epic-header">
        <div>
          <span className="epic-badge">SATÉLITE DSCOVR • PUNTO LAGRANGE L1</span>
          <h1>Observatorio Terrestre (EPIC)</h1>
          <p>
            Fotografías de disco completo de la Tierra tomadas a 1.5 millones de
            kilómetros de distancia.
          </p>
        </div>

        <div className="epic-date-control">
          <label htmlFor="epic-date">Fecha de captura</label>
          <input
            id="epic-date"
            type="date"
            value={selectedDate}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </section>

      {isLoading ? (
        <div className="loader-center">
          <BeatLoader color="#3b82f6" />
        </div>
      ) : error ? (
        <p className="epic-empty">{error}</p>
      ) : images.length === 0 ? (
        <p className="epic-empty">
          No hay capturas disponibles para el {selectedDate}. Prueba con otro día.
        </p>
      ) : (
        currentItem && (
          <>
            {/* === VISOR PRINCIPAL + TELEMETRÍA ORBITAL === */}
            <section className="epic-viewer">
              <div className={`epic-globe-frame ${isImageLoading ? 'loading' : ''}`}>
  {isImageLoading && (
    <div className="globe-loading-overlay">
      <BeatLoader color="#3b82f6" size={10} />
      <span>Descargando toma UTC...</span>
    </div>
  )}

  <img
    key={currentItem.identifier}
    src={buildEpicImageUrl(currentItem, 900)}
    alt={currentItem.caption}
    decoding="async"
    onLoad={() => setIsImageLoading(false)}
    onError={() => setIsImageLoading(false)}
  />

  <span className="epic-timestamp">
    UTC {currentItem.date.slice(11, 19)}
  </span>
</div>

              <aside className="epic-telemetry">
                <h3>Telemetría de Captura</h3>
                <p className="epic-caption">{currentItem.caption}</p>

                <div className="telemetry-grid">
                  <div className="telemetry-box">
                    <span>LATITUD CENTRO</span>
                    <strong>{currentItem.centroid_coordinates.lat.toFixed(2)}°</strong>
                  </div>
                  <div className="telemetry-box">
                    <span>LONGITUD CENTRO</span>
                    <strong>{currentItem.centroid_coordinates.lon.toFixed(2)}°</strong>
                  </div>
                  <div className="telemetry-box">
                    <span>POSICIÓN DSCOVR (X)</span>
                    <strong>
                      {Math.round(currentItem.dscovr_j2000_position.x).toLocaleString()} km
                    </strong>
                  </div>
                  <div className="telemetry-box">
                    <span>TOMA DEL DÍA</span>
                    <strong>
                      {activeIndex + 1} / {images.length}
                    </strong>
                  </div>
                </div>
              </aside>
            </section>

            {/* === TIRA DE MINIATURAS (ROTACIÓN DE LA TIERRA EN EL DÍA) === */}
            <section className="epic-strip">
              {images.map((item, idx) => (
                <button
                  key={item.identifier}
                  type="button"
                  className={`epic-thumb ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <img
                    src={buildEpicImageUrl(item, 180)}
                    alt={`Toma ${idx + 1}`}
                    loading="lazy"
                  />
                  <span>{item.date.slice(11, 16)} UTC</span>
                </button>
              ))}
            </section>
          </>
        )
      )}
    </main>
  )
}