import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { toast } from "react-toastify"
import { useSession } from "../context/SessionContext.jsx"
import { eliminarReceta, getRecetaById } from "../services/recetas.service.js"

export default function RecetaDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAdmin } = useSession()
  const [receta, setReceta] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function cargar() {
      try {
        const data = await getRecetaById(id)
        setReceta(data)
      } catch (error) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    cargar()
  }, [id])

  async function handleEliminar() {
    if (!window.confirm(`¿Seguro que querés eliminar "${receta.name}"?`)) return
    try {
      await eliminarReceta(receta._id)
      toast.success("Receta eliminada correctamente")
      navigate("/recetas")
    } catch (error) {
      toast.error(error.message)
    }
  }

  if (loading) return <p className="text-center text-secondary py-5">Cargando detalle...</p>
  if (!receta) return <p className="text-center text-danger py-5">No se encontró la receta.</p>

  const tags = Array.isArray(receta.tags) ? receta.tags : []

  return (
    <div>
      <div className="mb-4">
        <Link to="/recetas" className="text-decoration-none text-danger fw-semibold">
          <i className="bi bi-arrow-left"></i> Volver a todas las recetas
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-danger-subtle">
        <div className="row g-0">
          <div className="col-12 col-lg-6">
            <div className="p-3 p-lg-4 h-100">
              <div className="rounded-4 overflow-hidden h-100">
                <img
                  src={receta.image}
                  alt={receta.description}
                  className="w-100 h-100"
                  style={{ minHeight: "400px", maxHeight: "600px", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card-body p-4 p-lg-5 d-flex flex-column h-100">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <span className="btn btn-danger rounded-4 px-3">{receta.country}</span>
                <span className="btn btn-outline-danger rounded-4 px-3">{receta.category}</span>
                <span className="btn btn-outline-danger rounded-4 px-3">{receta.type}</span>
              </div>

              <h1 className="display-5 fw-bold text-dark mb-3">{receta.name}</h1>
              <p className="lead text-secondary mb-4">{receta.description}</p>

              <div className="border-top border-bottom py-3 mb-4">
                <div className="row g-3">
                  <div className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-clock text-danger fs-4"></i>
                      <div>
                        <small className="text-secondary d-block">Preparación</small>
                        <strong>{receta.prepTime} min</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-fire text-danger fs-4"></i>
                      <div>
                        <small className="text-secondary d-block">Cocción</small>
                        <strong>{receta.cookTime} min</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-bar-chart text-danger fs-4"></i>
                      <div>
                        <small className="text-secondary d-block">Dificultad</small>
                        <strong>{receta.difficulty}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-globe-asia-australia text-danger fs-4"></i>
                      <div>
                        <small className="text-secondary d-block">Origen</small>
                        <strong>{receta.country}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {tags.length > 0 && (
                <div className="mb-4">
                  <h6 className="fw-bold text-dark mb-2">Etiquetas</h6>
                  <div className="d-flex flex-wrap gap-2">
                    {tags.map((tag, i) => (
                      <span
                        key={i}
                        className="badge bg-danger-subtle text-danger border border-danger-subtle rounded-pill px-3 py-2"
                      >
                        "{tag}"
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-auto">
                {receta.recetaUrl && (
                  <a
                    href={receta.recetaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-danger btn-lg rounded-pill w-100"
                  >
                    Ver receta
                  </a>
                )}

                {isAdmin() && (
                  <div className="d-flex gap-2 mt-2">
                    <Link to={`/recetas/editar/${receta._id}`} className="btn btn-outline-danger rounded-pill w-50">
                      Editar
                    </Link>
                    <button
                      type="button"
                      onClick={handleEliminar}
                      className="btn btn-outline-danger rounded-pill w-50"
                    >
                      Eliminar
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}