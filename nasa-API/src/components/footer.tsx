import './footer.css'

export const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <p className="footer-source">
          Datos e imágenes de{' '}
          <a
            href="https://api.nasa.gov/"
            target="_blank"
            rel="noopener noreferrer"
          >
            NASA Open APIs
          </a>
        </p>

        <p className="footer-credits">
          Desarrollado con React &amp; TypeScript • © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}