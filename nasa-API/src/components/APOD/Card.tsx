import { Link } from 'react-router-dom'
import { type APOD_RESULT } from '../../types.d'
import './card.css'

interface Props {
  users: APOD_RESULT[]
}

export const Card = ({ users }: Props) => {
  return (
    <ul className='apod-grid'>
  {users.map((value) => {
    const id = value.date.slice(0, 10).replaceAll('-', '').slice(2)
    const thumbUrl = value.hdurl
          ? `https://wsrv.nl/?url=${encodeURIComponent(value.hdurl)}&w=500&output=webp&q=80`
          : ''
    return (
      <li className="card" key={value.post_id}>
        <Link to={`/apod/${id}`}>
          <p>{value.date.slice(0, 10)}</p>
          <h3>{value.title}</h3>
          <img
            src={thumbUrl}
            alt={value.title}
            loading='lazy'
          />
        </Link>
      </li>
    )
  })}
</ul>
  )
}