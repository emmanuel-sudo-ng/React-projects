import {useState, useEffect} from 'react'
import { type NEOWS_RESPONSE, type NEO_ASTEROID } from '../types.d'

export const useNeows= () => {

    const API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'
  const today = new Date().toISOString().slice(0, 10)
  const [selectedDate, setSelectedDate] = useState<string>(today)
  const [asteroids, setAsteroids] = useState<NEO_ASTEROID[]>([])
  const [onlyHazardous, setOnlyHazardous] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsLoading(true)
    setError(null)

    fetch(
      `https://api.nasa.gov/neo/rest/v1/feed?start_date=${selectedDate}&end_date=${selectedDate}&api_key=${API_KEY}`
    )
      .then((res) => {
        if (!res.ok) throw new Error('No se pudo conectar con el radar NeoWs')
        return res.json()
      })
      .then((data: NEOWS_RESPONSE) => {
        const list = data.near_earth_objects[selectedDate] || []
        const sorted = list.toSorted((a, b) => {
          const distA = Number(a.close_approach_data[0]?.miss_distance.kilometers || 0)
          const distB = Number(b.close_approach_data[0]?.miss_distance.kilometers || 0)
          return distA - distB
        })
        setAsteroids(sorted)
        setIsLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setIsLoading(false)
      })
  }, [selectedDate])


  return {isLoading, error, asteroids, setOnlyHazardous,onlyHazardous, selectedDate, setSelectedDate}
}