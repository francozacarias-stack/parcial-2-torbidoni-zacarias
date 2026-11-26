import { Link, Outlet, useNavigate } from "react-router"
import { useSession } from "../context/SessionContext.jsx"

export default function Layout() {
  const { user, logout, isSuperAdmin } = useSession()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/login")
  }

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-recetas mb-4 bg-danger-subtle shadow-sm py-3">
        <div className="container">
          <div className="row w-100 align-items-center g-0">
            <div className="col-4 d-flex justify-content-start gap-2">
              {user && (
                <>
                  <Link to="/recetas" className="btn btn-outline-danger rounded-pill px-4">
                    Recetas
                  </Link>
                  <Link to="/chefs" className="btn btn-outline-danger rounded-pill px-4">
                    Chefs
                  </Link>
                </>
              )}
            </div>

            <div className="col-4 d-flex justify-content-center">
              <div className="col-7 col-md-5 col-lg-4 col-xl-3 text-center">
                <Link to="/">
                  <img src="/img/recetas-de-asia-logo.png" className="img-fluid" alt="Logo" />
                </Link>
              </div>
            </div>

            <div className="col-4 d-flex justify-content-end align-items-center gap-2">
              {user ? (
                <>
                  {isSuperAdmin() && (
                    <Link to="/usuarios" className="btn btn-danger rounded-pill px-4">
                      <i className="bi bi-people me-1"></i>Usuarios
                    </Link>
                  )}
                  <span className="btn bg-white text-danger border border-danger rounded-pill px-4 pe-none d-none d-lg-inline-block">
                    {user.username} ({user.rol})
                  </span>
                  <button onClick={handleLogout} className="btn btn-outline-danger rounded-pill px-4">
                    Salir
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline-danger rounded-pill px-4">
                    Ingresar
                  </Link>
                  <Link to="/register" className="btn btn-danger rounded-pill px-4">
                    Registrarse
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="container pb-5">
        <Outlet />
      </main>
    </div>
  )
}