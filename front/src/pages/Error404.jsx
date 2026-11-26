import { Link } from "react-router"
import { useSession } from "../context/SessionContext.jsx"

export default function Error404() {
  const { user } = useSession()

  return (
    <div className="row justify-content-center align-items-center py-4">
      <div className="col-12 col-md-9 col-lg-7">
        <div className="card border-0 shadow-sm rounded-4 bg-danger-subtle text-center p-4 p-md-5">
          <div className="card-body">
            <img
              src="/img/chef404.webp"
              alt="Chef confundido - Página no encontrada"
              className="img-fluid rounded-4 mb-4"
              style={{ maxHeight: "240px", objectFit: "cover" }}
            />

            <h1 className="display-3 fw-bold text-danger mb-2">404</h1>
            <h2 className="h3 fw-bold text-dark mb-3">Página no encontrada</h2>
            <p className="text-secondary lead mb-4">
              El plato o la sección que estás buscando no existe o fue movida del menú.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-2">
              <Link to="/" className="btn btn-danger rounded-pill px-4">
                Ir al inicio
              </Link>
              {user && (
                <Link to="/recetas" className="btn btn-outline-danger rounded-pill px-4">
                  Ver recetas
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}