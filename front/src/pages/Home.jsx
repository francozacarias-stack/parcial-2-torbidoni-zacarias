import { Link } from "react-router"
import { useSession } from "../context/SessionContext.jsx"

export default function Home() {
  const { user } = useSession()

  return (
    <div className="bg-danger-subtle d-flex justify-content-center align-items-center vh-100">
      <div className="d-flex flex-column align-items-center gap-3">
        <img src="/img/recetas-de-asia-logo.png" className="w-25 h-auto" alt="Recetas de Asia" />
        <div className="d-flex flex-column align-items-center gap-3">
          {user ? (
            <div className="d-flex gap-2">
              <Link to="/recetas" className="btn btn-danger rounded-4 fs-5 px-4">
                Ver todas las recetas
              </Link>
              <Link to="/chefs" className="btn btn-outline-danger rounded-4 fs-5 px-4">
                Ver Chefs
              </Link>
            </div>
          ) : (
            <div className="d-flex gap-2">
              <Link to="/login" className="btn btn-danger rounded-4 px-4">
                Iniciar sesión
              </Link>
              <Link to="/register" className="btn btn-outline-danger rounded-4 px-4">
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}