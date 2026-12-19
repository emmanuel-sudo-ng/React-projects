import { useState, useEffect } from "react"
import { type SolData } from "../types.d"
import { INSIGTH_URL } from "../constants"
export const useInsights = () => {

const API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'
 const [solsData, setSolsData] = useState<Record<string, SolData>>({})
  const [solKeys, setSolKeys] = useState<string[]>([])
  const [selectedSol, setSelectedSol] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    fetch(`${INSIGTH_URL}?api_key=${API_KEY}&feedtype=json&ver=1.0`)
      .then((res) => res.json())
      .then((res) => {
        const keys: string[] = res.sol_keys ?? []
        setSolKeys(keys)
        setSolsData(res)
        if (keys.length > 0) {
          setSelectedSol(keys[keys.length - 1])
        }
        setIsLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setIsLoading(false)
      })
  }, [])

  return {solsData, solKeys,selectedSol, isLoading, setSelectedSol}
}