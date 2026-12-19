import { NavLink } from "react-router-dom"
import './header.css'
export const Header = () => {

    return (
      <header>
      <div className="logo">
        <NavLink to='/'>

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyRtElww28PdSiTLSfW71D0efTr-Ze9_5HX88bI85i_Q&s=10"
          width={36}
          height={36}
          alt="NASA logo"
        />
        </NavLink>
        <h1>NASA prueba API</h1>
      </div>

      <nav>
        <ul>
          <li>
            <NavLink to="/apods">APOD (Foto del día)</NavLink>
          </li>
          <li>
            <NavLink to="/insight">Marte • InSight</NavLink>
          </li>
          <li>
            <NavLink to="/images">Biblioteca Multimedia</NavLink>
          </li>
          <li>
            <NavLink to='/epic'>imagenes del EPIC</NavLink>
          </li>
          <li>
            <NavLink to='/neo'>NeoWs</NavLink>
          </li>
        </ul>
      </nav>
    </header>
    )
}