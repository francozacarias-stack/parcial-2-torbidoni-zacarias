import { useEffect, useState } from "react"
import { Link } from "react-router"
import { toast } from "react-toastify"
import { useSession } from "../context/SessionContext.jsx"
import { getRecetas } from "../services/recetas.service.js"

export default function Recetas() {
  const { isAdmin } = useSession()
  const [recetas, setRecetas] = useState([])
  const [paginacion, setPaginacion] = useState({ page: 1, totalPages: 1 })
  const [filtros, setFiltros] = useState({
    country: "",
    type: "",
    difficulty: "",
    plato: "",
    page: 1,
  })
  const [busquedaInput, setBusquedaInput] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function cargar() {
      setLoading(true)
      try {
        const res = await getRecetas(filtros)
        if (Array.isArray(res)) {
          setRecetas(res)
          setPaginacion({ page: 1, totalPages: 1 })
        } else {
          setRecetas(res.platos || res.recetas || res.data || [])
          setPaginacion({
            page: res.page || res.paginacion?.page || 1,
            totalPages: res.totalPages || res.paginacion?.totalPages || 1,
          })
        }
      } catch (error) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    cargar()
  }, [filtros])

  function handleFiltroChange(campo, valor) {
    setFiltros((prev) => ({ ...prev, [campo]: valor, page: 1 }))
  }

  function handleBuscar(e) {
    e.preventDefault()
    setFiltros((prev) => ({ ...prev, plato: busquedaInput, page: 1 }))
  }

  function limpiarFiltros() {
    setBusquedaInput("")
    setFiltros({ country: "", type: "", difficulty: "", plato: "", page: 1 })
  }

  return (
    <div>
      <div className="mb-4">
        <h1 className="display-5 fw-bold text-dark">Todas las recetas</h1>
        <p className="text-secondary lead">Descubrí recetas tradicionales de diferentes países asiáticos.</p>
      </div>

      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
        <div className="d-flex flex-wrap gap-2">
          <Link className="btn btn-outline-danger rounded-pill text-danger bg-white px-4" to="/chefs">
            Ver Chefs
          </Link>
          <button
            type="button"
            onClick={limpiarFiltros}
            className="btn btn-outline-danger rounded-pill text-danger bg-white px-4"
          >
            Ver todas
          </button>

          <select
            className="form-select w-auto rounded-pill border-danger text-center text-danger"
            value={filtros.country}
            onChange={(e) => handleFiltroChange("country", e.target.value)}
          >
            <option value="">País...</option>
            <option value="India">India</option>
            <option value="Japon">Japón</option>
            <option value="Tailandia">Tailandia</option>
            <option value="China">China</option>
            <option value="Vietnam">Vietnam</option>
            <option value="Corea del Sur">Corea del Sur</option>
          </select>

          <select
            className="form-select w-auto rounded-pill border-danger text-center text-danger"
            value={filtros.type}
            onChange={(e) => handleFiltroChange("type", e.target.value)}
          >
            <option value="">Tipo...</option>
            <option value="Vegetariano">Vegetariano</option>
            <option value="No Vegetariano">No Vegetariano</option>
          </select>

          <select
            className="form-select w-auto rounded-pill border-danger text-center text-danger"
            value={filtros.difficulty}
            onChange={(e) => handleFiltroChange("difficulty", e.target.value)}
          >
            <option value="">Dificultad...</option>
            <option value="Fácil">Fácil</option>
            <option value="Media">Media</option>
            <option value="Difícil">Difícil</option>
          </select>

          {isAdmin() && (
            <Link className="btn btn-danger rounded-pill px-3" to="/recetas/nueva">
              Crear +
            </Link>
          )}
        </div>

        <form onSubmit={handleBuscar} className="d-flex col-12 col-lg-3">
          <input
            type="search"
            className="form-control rounded-start-pill"
            placeholder="Buscar plato..."
            value={busquedaInput}
            onChange={(e) => setBusquedaInput(e.target.value)}
          />
          <button className="btn btn-danger rounded-end-pill px-3" type="submit">
            <i className="bi bi-search"></i>
          </button>
        </form>
      </div>

      {loading ? (
        <p className="text-center text-secondary py-5">Cargando recetas...</p>
      ) : (
        <>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {recetas.map((item) => (
              <div className="col" key={item._id}>
                <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden bg-danger-subtle">
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex gap-2 mb-2">
                      <span className="btn btn-danger rounded-4 text-wrap fs-6">{item.country}</span>
                      <span className="btn btn-outline-danger rounded-4 text-wrap fs-6">{item.category}</span>
                    </div>
                    <h5 className="card-title fw-bold text-dark mb-2">{item.name}</h5>
                    <p className="card-text text-muted small mb-3 flex-grow-1">{item.description}</p>
                    <div className="d-flex flex-column gap-1 small mb-3 border-top border-bottom py-2">
                      <div className="d-flex justify-content-between">
                        <span className="fw-semibold text-secondary">Tipo:</span>
                        <span>{item.type}</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="fw-semibold text-secondary">Dificultad:</span>
                        <span>{item.difficulty}</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="fw-semibold text-secondary">Prep / Cocción:</span>
                        <span>{item.prepTime}m / {item.cookTime}m</span>
                      </div>
                    </div>
                    <div className="mt-auto d-grid gap-2">
                      {item.recetaUrl && (
                        <a href={item.recetaUrl} target="_blank" rel="noreferrer" className="btn btn-danger">
                          Ver receta
                        </a>
                      )}
                      <Link to={`/recetas/${item._id}`} className="btn btn-outline-danger btn-sm">
                        Detalles del plato
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {paginacion.totalPages > 1 && (
            <div className="d-flex justify-content-center gap-2 mt-5">
              {paginacion.page > 1 && (
                <button
                  onClick={() => setFiltros((prev) => ({ ...prev, page: paginacion.page - 1 }))}
                  className="btn btn-outline-danger rounded-pill"
                >
                  ← Anterior
                </button>
              )}
              <span className="btn btn-danger rounded-pill">
                Página {paginacion.page} de {paginacion.totalPages}
              </span>
              {paginacion.page < paginacion.totalPages && (
                <button
                  onClick={() => setFiltros((prev) => ({ ...prev, page: paginacion.page + 1 }))}
                  className="btn btn-outline-danger rounded-pill"
                >
                  Siguiente →
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}