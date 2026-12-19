import { useState, useEffect } from "react"
import { APODS_URL } from "../constants"
import { type APOD_RESULT } from "../types.d"
export const useApod = () => {

    const API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    const today = `${year}-${month}-${day}`
  
    const [data, setData] = useState<APOD_RESULT[]>([])
    const [currentPage, setCurrentPage] = useState<number>(1)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [startDate, setStartDate] = useState<string>('2026-01-01')
    const [endDate, setEndDate] = useState<string>(today)
    const dateFrom = startDate.replaceAll('-', '').slice(2)
    const dateTo = endDate.replaceAll('-', '').slice(2)
    const [totalPages, setTotalPages] = useState(1)
  
  useEffect(() => {
    setIsLoading(true)
    fetch(
      `${APODS_URL}?api_key=${API_KEY}&date_from=${dateFrom}&date_to=${dateTo}&page=${currentPage}&per_page=10`
    )
      .then((res) => {
        const pagesHeader = res.headers.get('X-WP-TotalPages')
    if (pagesHeader) {
      setTotalPages(Number(pagesHeader))
    }
    return res.json()
      })
      .then((res) => {
        console.log(res)
        setData(Array.isArray(res) ? res : [])
        setIsLoading(false)
      })
      .catch((error) => {
        console.log(error)
        setIsLoading(false)
      })
  }, [currentPage, dateFrom, dateTo])


  return {data, setCurrentPage,currentPage, isLoading, today,totalPages, setEndDate, setStartDate, endDate, startDate}

}