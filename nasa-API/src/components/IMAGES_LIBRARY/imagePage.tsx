import React, { useState } from "react"
import { type MEDIA_TYPES  } from "../../types.d"
import { BeatLoader } from "react-spinners"
import './images.css'
import { Images } from "./images"
import { useNasaMedia } from "../../hooks/useNasaMedia"
import { useDebounce } from '../../hooks/useDebounce'

export const ImagePage = () => {

    const [currentPage, setCurrentPage] = useState<number>(1)
  const [search, setSearch] = useState<string>('Nasa')
  const [selectedFilters, setSelectedFilters] = useState<MEDIA_TYPES[]>([])
    
    const debouncedSearch = useDebounce(search, 500)
    const { data, isLoading } = useNasaMedia(
      debouncedSearch,
      selectedFilters,
      currentPage
    )

  const isDebouncing = search !== debouncedSearch && search.trim() !== ''
  const showLoader = isLoading || isDebouncing



    const handleNextPage = () => {
        setCurrentPage(prev => prev + 1)
    }
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    setCurrentPage(1)
  }

  const handleFilters = (type: MEDIA_TYPES) => {
    setCurrentPage(1)
    setSelectedFilters((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    )
  }

    return (
   <main className="images-page">
  <div className="search-panel">
    <div className="search-box">
      <label htmlFor="nasa-search">Busca en el archivo de la NASA</label>
      <input
        id="nasa-search"
        onChange={handleSearch}
        type="text"
        placeholder="Por ejemplo: Orion, Apollo 11, Saturn..."
      />
    </div>

    <div className="filters">
      <h3>Filtros:</h3>
      <button
        type="button"
        className={selectedFilters.includes('image') ? 'active' : ''}
        onClick={() => handleFilters('image')}
      >
        Imagen
      </button>
      <button
        type="button"
        className={selectedFilters.includes('video') ? 'active' : ''}
        onClick={() => handleFilters('video')}
      >
        Video
      </button>
      <button
        type="button"
        className={selectedFilters.includes('audio') ? 'active' : ''}
        onClick={() => handleFilters('audio')}
      >
        Audio
      </button>
    </div>
  </div>

  {showLoader ? (
    <div className="loader-center">
      <BeatLoader color="#3b82f6" />
    </div>
  ) : data.length === 0 ? (
    <p className="empty-state">
      {search.trim()
        ? `No se encontraron resultados para "${search}"`
        : 'Escribe algo para buscar en la biblioteca de la NASA'}
    </p>
  ) : (
    <>
      <section className="images">
        <Images images={data} />
      </section>
      <div className="images-pagination">
        <button type="button" onClick={handleNextPage}>
          Siguiente Página →
        </button>
      </div>
    </>
  )}
</main>
    )
}