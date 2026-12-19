import { useEffect, useState } from 'react'
import { IMAGE_LIBRARY_URL } from '../constants'
import type { IMAGES_LIBRARY_RESULT, MEDIA_TYPES } from '../types.d'

export const useNasaMedia = (
  debouncedSearch: string,
  selectedFilters: MEDIA_TYPES[],
  currentPage: number
) => {
  const [data, setData] = useState<IMAGES_LIBRARY_RESULT>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setData([])
      setIsLoading(false)
      return
    }

    const controller = new AbortController()
    setIsLoading(true)
    setError(null)

    const mediaParam =
      selectedFilters.length > 0 ? `&media_type=${selectedFilters.join(',')}` : ''

    fetch(
      `${IMAGE_LIBRARY_URL}/search?q=${encodeURIComponent(
        debouncedSearch
      )}&page_size=10&page=${currentPage}${mediaParam}`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error('Error al buscar en la biblioteca de la NASA')
        return res.json()
      })
      .then((res) => {
        setData(res.collection?.items || [])
        setIsLoading(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message)
        setIsLoading(false)
      })

    return () => controller.abort()
  }, [currentPage, debouncedSearch, selectedFilters])

  return { data, isLoading, error, setData, setIsLoading}
}