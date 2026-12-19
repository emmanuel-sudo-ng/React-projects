import { useParams, Link } from 'react-router-dom'
import { BeatLoader } from 'react-spinners'
import'./apodDetail.css'
import { useApodDetails } from '../../hooks/useApodDetails'

export function ApodDetail() {
  
  const { id } = useParams<{ id: string }>()
  const { isLoading, apod, getPlainText} = useApodDetails(id)
  
  if (isLoading) return <BeatLoader />
  if (!apod) return <p>No se encontró el APOD.</p>

  return (
    <main className="detail-view">
      <Link to="/apods">← Volver al inicio</Link>
      <h1>{apod.title}</h1>
      <img src={apod.hdurl}/>  
      <p>{getPlainText(apod.explanation)}</p>    
    </main>
  )
}