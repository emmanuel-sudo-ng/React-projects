import './App.css'
import { useState } from 'react';
import  {ListOfUsers} from './components/listOfUsers'
import { ClipLoader } from "react-spinners";
import { useFetch } from './hooks/useFetch';
function App() {

   const [showColors, setShowColors] = useState(false)

   const {setCurrentPage,isLoading, toggleSortByCountry, handleInitialState, setFilterCountry, handleDeleteUsers, sortedUsers, handleChangeSort} = useFetch()

  
  const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFilterCountry(value)
  }
  const handleColor = () => {
      setShowColors(!showColors)
  }


  
  

  return (
    <>
    <header style={{display : 'flex', justifyContent : 'center', gap : '15px', marginTop : '10px', marginBottom : '30px'}}>
      <button onClick={handleColor}>Colorear tabla</button>
      <button onClick={handleInitialState}>Restaurar estado inicial</button>
      <button onClick={toggleSortByCountry}>Ordenar por Pais</button>
      <input onChange={handleChange} type='text'></input>
    </header>
    
      <section style={{display : 'flex' , justifyContent : 'center', alignItems : 'center', flexDirection : 'column'}}>
      <h1>
      Table of Users
    </h1>
   {sortedUsers.length > 0 && (
          <ListOfUsers
            deleteUsers={handleDeleteUsers}
            users={sortedUsers}
            colors={showColors}
            changeSorting={handleChangeSort}
          />
        )}

        <div style={{ marginTop: '20px', marginBottom: '20px' }}>
          {isLoading ? (
            <ClipLoader color="#6366f1" />
          ) : (
            <button style={{ width: '100%', minWidth: '180px' }} onClick={() => setCurrentPage(prev => prev + 1)}>
              cargar mas ...
            </button>
          )}
        </div>
      
</section>
    </>
  )
}

export default App
