import { BeatLoader } from "react-spinners"
import './insigth.css'
import { useInsights } from "../../hooks/useInsigths"
export const Insight = () => {

 const {isLoading, selectedSol,solsData, solKeys, setSelectedSol} =  useInsights()
  

  if (isLoading) return <div className="loader-center">
      <BeatLoader color='var(--mars-accent)' />
    </div>
  if (!selectedSol || !solsData[selectedSol]) {
    return <p>No hay reportes disponibles de Mars InSight.</p>
  }

  const activeData = solsData[selectedSol]
  const windDeg = activeData.WD?.most_common?.compass_degrees ?? 0
  const windPoint = activeData.WD?.most_common?.compass_point ?? 'N/A'

  return (
   <section className="mars-dashboard">
      <div className="hero-sol">
        <header className="hero-header">
          <div>
            <span className="mission-tag">ELYSIUM PLANITIA • INSIGHT LANDER</span>
            <h1>Sol {selectedSol}</h1>
            <p className="earth-date">
              {new Date(activeData.First_UTC).toLocaleDateString('es-ES', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
          <div className="season-badge">
            Estación: <strong>{activeData.Season}</strong>
          </div>
        </header>

        <div className="metrics-grid">
          <div className="metric-card">
            <h3>Temperatura del aire</h3>
            <p className="main-value">
              {activeData.AT ? `${activeData.AT.av.toFixed(1)} °C` : 'N/D'}
            </p>
            {activeData.AT && (
              <div className="min-max">
                <span>Mín: {activeData.AT.mn.toFixed(1)}°</span>
                <span>Máx: {activeData.AT.mx.toFixed(1)}°</span>
              </div>
            )}
          </div>

          <div className="metric-card wind-card">
            <div>
              <h3>Viento horizontal</h3>
              <p className="main-value">
                {activeData.HWS ? `${activeData.HWS.av.toFixed(1)} m/s` : 'N/D'}
              </p>
              <span className="sub-detail">Dirección dominante: {windPoint} ({windDeg}°)</span>
            </div>

            <div className="compass" title={`Viento desde ${windPoint}`}>
              <span className="n-label">N</span>
              <div
                className="compass-arrow"
                style={{ transform: `rotate(${windDeg}deg)` }}
              />
            </div>
          </div>

          <div className="metric-card">
            <h3>Presión atmosférica</h3>
            <p className="main-value">
              {activeData.PRE ? `${activeData.PRE.av.toFixed(0)} Pa` : 'N/D'}
            </p>
            <span className="sub-detail">~0.7% de la presión terrestre</span>
          </div>
        </div>
      </div>

      <div className="sol-selector">
        <h3>Últimos {solKeys.length} Soles registrados</h3>
        <div className="sols-row">
          {solKeys.map((sol) => {
            const item = solsData[sol]
            const isSelected = sol === selectedSol
            return (
              <button
                key={sol}
                type="button"
                className={`sol-tab ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedSol(sol)}
              >
                <strong>Sol {sol}</strong>
                <span>
                  {new Date(item.First_UTC).toLocaleDateString('es-ES', {
                    day: '2-digit',
                    month: 'short',
                  })}
                </span>
                <small>{item.AT ? `${item.AT.av.toFixed(0)}°C` : '—'}</small>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}