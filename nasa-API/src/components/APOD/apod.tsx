import { Card } from './Card'
import { BeatLoader } from 'react-spinners'

import './apod.css'
import { useApod } from '../../hooks/useApod'
export const ApodPage = () => {

 const {setCurrentPage, currentPage, 
  totalPages, setEndDate,data, startDate,
   endDate, setStartDate, today, isLoading
  } = useApod()
  

 
 

  const getPageNumbers = (current: number, total: number): (number | string)[] => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, '...', total]
  }

  if (current >= total - 3) {
    return [1, '...', total - 4, total - 3, total - 2, total - 1, total]
  }

  return [1, '...', current - 1, current, current + 1, '...', total]
}



  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const fechaInicio = String(formData.get('fecha_inicio') ?? '')
    const fechaFin = String(formData.get('fecha_fin') ?? '')

    if (fechaInicio && fechaFin) {
      setCurrentPage(1)
      setStartDate(fechaInicio)
      setEndDate(fechaFin)
    }
  }

    return (
        <>
          <main className="apod-page">
    <form id="rango-fechas-form" onSubmit={handleSubmit}>
      <fieldset>
        <legend>Selecciona un rango de fechas</legend>

        <div className="date-field">
          <label htmlFor="fecha-inicio">Desde</label>
          <input
            type="date"
            id="fecha-inicio"
            name="fecha_inicio"
            defaultValue={startDate}
            max={today}
            required
          />
        </div>

        <div className="date-field">
          <label htmlFor="fecha-fin">Hasta</label>
          <input
            type="date"
            id="fecha-fin"
            name="fecha_fin"
            defaultValue={endDate}
            max={today}
            required
          />
        </div>

        <button type="submit">Aplicar</button>
      </fieldset>
    </form>

    {isLoading ? (
      <div className="apod-loader">
        <BeatLoader color="#3b82f6" />
      </div>
    ) : (
      <>
        <Card users={data} />
       {totalPages > 1 && (
  <nav className="pagination-numbers" aria-label="Paginación de APOD">
    <button
      type="button"
      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
      disabled={currentPage === 1}
      aria-label="Página anterior"
    >
      ←
    </button>

    {getPageNumbers(currentPage, totalPages).map((page, idx) =>
      page === '...' ? (
        <span key={`dots-${idx}`} className="pagination-dots">
          ...
        </span>
      ) : (
        <button
          key={page}
          type="button"
          className={currentPage === page ? 'active' : ''}
          onClick={() => {
            setCurrentPage(Number(page))
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          {page}
        </button>
      )
    )}

    <button
      type="button"
      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
      disabled={currentPage === totalPages}
      aria-label="Página siguiente"
    >
      →
    </button>
  </nav>
)}
      </>
    )}
  </main>
      </>
    )
}