import { useEffect, useState } from "react"
import { type APOD_RESULT } from "../types.d"
export const useApodDetails = ( apodId: string | undefined) => {

const API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'
const [apod, setApod] = useState<APOD_RESULT | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const getPlainText = (html: string) => {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  return doc.body.textContent || ''
    }
  useEffect(() => {
    if (!apodId) return
    setIsLoading(true)

    fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/${apodId}/?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((res: APOD_RESULT) => {
        setApod(res)
        console.log(res)
        setIsLoading(false)
      })
      .catch((error) => {
        console.error(error)
        setIsLoading(false)
      })
  }, [apodId])

  return {isLoading, apod, getPlainText}

}