import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { toast } from "react-toastify"
import { eliminarReceta, getRecetaById } from "../services/recetas.service.js"

export default function EliminarReceta() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [receta, setReceta] = useState(null)

  useEffect(() => {
    async function cargar() {
      try {
        const data = await getRecetaById(id)
        setReceta(data)
      } catch (error) {
        toast.error(error.message)
      }
    }
    cargar()
  }, [id])

  async function handleEliminar(e) {
    e.preventDefault()
    try {
      await eliminarReceta(id)
      toast.success("Receta eliminada")
      navigate("/recetas")
    } catch (error) {
      toast.error(error.message)
    }
  }

  if (!receta) return <p className="text-center text-secondary py-5">Cargando receta...</p>

  return (
    <div>
      <div className="mb-4">
        <Link to={`/recetas/${id}`} className="text-decoration-none text-danger fw-semibold">
          <i className="bi bi-arrow-left"></i> Volver a la receta
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 bg-danger-subtle">
        <div className="card-body p-4 p-lg-5">
          <div className="text-center mb-4">
            <i className="bi bi-exclamation-triangle text-danger display-4"></i>
            <h1 className="fw-bold text-dark mt-3 mb-2">Eliminar receta</h1>
            <p className="text-secondary mb-0">¿Estás seguro de que querés eliminar esta receta?</p>
          </div>

          <div className="card border-0 bg-white rounded-4 overflow-hidden mb-4">
            <div className="row g-0 align-items-center">
              <div className="col-12 col-md-4">
                <div className="p-3">
                  <div className="rounded-4 overflow-hidden">
                    <img src={receta.image} alt={receta.name} className="w-100" style={{ height: "220px", objectFit: "cover" }} />
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-8">
                <div className="card-body p-4">
                  <div className="d-flex flex-wrap gap-2 mb-2">
                    <span className="badge bg-danger rounded-pill px-3 py-2">{receta.country}</span>
                    <span className="badge bg-danger-subtle text-danger rounded-pill px-3 py-2">{receta.category}</span>
                  </div>
                  <h2 className="fw-bold text-dark mb-2">{receta.name}</h2>
                  <p className="text-secondary mb-0">{receta.description}</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleEliminar}>
            <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
              <Link to={`/recetas/${id}`} className="btn btn-outline-danger rounded-pill px-4">Cancelar</Link>
              <button type="submit" className="btn btn-danger rounded-pill px-4">
                <i className="bi bi-trash me-2"></i>Eliminar receta
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}