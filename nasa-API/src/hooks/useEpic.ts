import { useState, useEffect } from "react"
import { type EPIC_IMAGE } from "../types.d"
export const useEpic = () => {

const API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'

  const buildEpicImageUrl = (item: EPIC_IMAGE, width = 800) => {
    const [year, month, day] = item.date.slice(0, 10).split('-')
    const rawUrl = `https://epic.gsfc.nasa.gov/archive/natural/${year}/${month}/${day}/png/${item.image}.png`
    return `https://wsrv.nl/?url=${encodeURIComponent(rawUrl)}&w=${width}&output=webp&q=85`
  }
    const [images, setImages] = useState<EPIC_IMAGE[]>([])
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsLoading(true)
    setError(null)
    setActiveIndex(0)

    const endpoint = selectedDate
      ? `https://api.nasa.gov/EPIC/api/natural/date/${selectedDate}?api_key=${API_KEY}`
      : `https://api.nasa.gov/EPIC/api/natural?api_key=${API_KEY}`

    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error('Error al conectar con el satélite DSCOVR')
        return res.json()
      })
      .then((data: EPIC_IMAGE[]) => {
        setImages(data)
        // Si cargó las más recientes sin fecha, rellenamos el input con esa fecha
        if (!selectedDate && data.length > 0) {
          setSelectedDate(data[0].date.slice(0, 10))
        }
        setIsLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setIsLoading(false)
      })
  }, [selectedDate])

  const [isImageLoading, setIsImageLoading] = useState<boolean>(true)

useEffect(() => {
  if (images.length <= 1) return

  images.forEach((item, index) => {
    if (index === 0) return 
    const preload = new window.Image()
    preload.src = buildEpicImageUrl(item, 900)
  })
}, [images])

useEffect(() => {
  setIsImageLoading(true)
}, [activeIndex, selectedDate])

return {isImageLoading, images, error, isLoading, selectedDate, setSelectedDate, activeIndex, buildEpicImageUrl, setActiveIndex, setIsImageLoading}

}