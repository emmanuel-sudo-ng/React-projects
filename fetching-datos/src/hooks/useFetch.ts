import { useState, useEffect, useMemo, useRef } from "react"
import { type User,SORTBY  } from "../types.d"



export const useFetch = () => {
      const [data, setData] = useState<User[]>([])
      const initialState = useRef<User[]>([])
      const [sorting, setSorting] = useState<SORTBY>(SORTBY.NONE)
      const [filterCountry, setFilterCountry] = useState<string>('')
      const [isLoading, setisLoading] = useState<boolean>(false)
      const [currentPage, setCurrentPage] = useState<number>(1)
    useEffect(() => {

    setisLoading(true)
    fetch('https://randomuser.me/api/?results=10&seed=emmanuelv&page=' + currentPage)
    .then((res) => res.json())
    .then((res) => {
        const resultados = res.results
        if (currentPage == 1) {
          initialState.current = resultados
        }
      setisLoading(false)
      setData(prev => [...prev, ...resultados])
    })

  }, [currentPage])



  const filteredUsers = useMemo(()=> {
    return filterCountry != '' && filterCountry.length > 0 ?
    data.filter(user => (
      user.location.country.toLowerCase().includes(filterCountry.toLowerCase())
    )) : data

  }, [data,filterCountry])

  console.log(filteredUsers)

  const toggleSortByCountry = () => {
    const newSortingValue = sorting === SORTBY.NONE ? SORTBY.COUNTRY : SORTBY.NONE
    setSorting(newSortingValue)
  }


  const sortedUsers = useMemo(() => {
    
    if(sorting === SORTBY.COUNTRY){
      return filteredUsers.toSorted((a,b) => a.location.country.localeCompare(b.location.country))
    }
    if(sorting === SORTBY.NAME){
      return filteredUsers.toSorted((a,b) => a.name.first.localeCompare(b.name.first))
    }
    if(sorting === SORTBY.LAST){
      return filteredUsers.toSorted((a,b) => a.name.last.localeCompare(b.name.last))
    }
 
    return filteredUsers
    
  }, [filteredUsers, sorting])

    const handleInitialState = () => {
    setData(initialState.current)
  }
  
  const handleDeleteUsers = (id : string) => {
    setData(data.filter((data) => data.login.uuid != id))

  }

  const handleChangeSort = (sort: SORTBY) => {
    setSorting(prevSorting => (prevSorting === sort ? SORTBY.NONE : sort))
  }

  return {setFilterCountry, isLoading, toggleSortByCountry, sortedUsers, handleChangeSort, handleDeleteUsers, handleInitialState, setCurrentPage}
}