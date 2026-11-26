import { useState, useEffect } from "react"
import { Link } from "react-router"
import { getChefs, deleteChef } from "../services/chefs.service"
import { useSession } from "../context/SessionContext"
import { toast } from "react-toastify"

export default function Chefs() {
  const [chefs, setChefs] = useState([])
  const [loading, setLoading] = useState(true)
  const { isAdmin } = useSession()

  const cargarChefs = () => {
    setLoading(true)
    getChefs()
      .then((data) => setChefs(Array.isArray(data) ? data : []))
      .catch((err) => toast.error(err.message || "Error al cargar los chefs"))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    cargarChefs()
  }, [])

  const handleEliminar = async (id, nombre) => {
    if (!window.confirm(`¿Seguro que querés eliminar al chef ${nombre}?`)) return

    try {
      await deleteChef(id)
      toast.success("Chef eliminado correctamente")
      setChefs((prev) => prev.filter((c) => c._id !== id))
    } catch (err) {
      toast.error(err.message || "Error al eliminar el chef")
    }
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold display-5">Nuestros Chefs</h1>
        <p className="text-muted">Los mejores Chefs del mundo, listos para servirte.</p>

        <div className="d-flex flex-wrap gap-2 mt-3">
          <Link to="/recetas" className="btn btn-outline-danger rounded-pill px-4">
            Ver todas las recetas
          </Link>
          {isAdmin() && (
            <Link to="/chefs/nuevo" className="btn btn-danger rounded-pill px-4">
              + Agregar Chef
            </Link>
          )}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-danger" role="status" />
        </div>
      ) : (
        <div className="row g-4">
          {chefs.map((chef) => (
            <div key={chef._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden bg-danger-subtle">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="card-img-top"
                  style={{ height: "230px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold mb-2">{chef.name}</h5>
                  <p className="mb-1 small">
                    <strong>País:</strong> {chef.country}
                  </p>
                  <p className="mb-1 small">
                    <strong>Plato de especialidad:</strong> {chef.specialty}
                  </p>
                  <p className="mb-1 small">
                    <strong>Edad:</strong> {chef.age}
                  </p>
                  <p className="mb-2 small">
                    <strong>Tiene estrellas Michelin:</strong> {chef.stars}
                  </p>

                  {chef.book && (
                    <p className="mb-3 small">
                      <a
                        href={chef.book}
                        target="_blank"
                        rel="noreferrer"
                        className="text-danger fw-semibold text-decoration-none"
                      >
                        Ver libro del chef →
                      </a>
                    </p>
                  )}

                  {isAdmin() && (
                    <div className="mt-auto d-flex gap-2 pt-2 border-top border-danger-subtle">
                      <Link
                        to={`/chefs/editar/${chef._id}`}
                        className="btn btn-sm btn-outline-danger rounded-pill flex-grow-1"
                      >
                        Editar
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleEliminar(chef._id, chef.name)}
                        className="btn btn-sm btn-danger rounded-pill flex-grow-1"
                      >
                        Eliminar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}