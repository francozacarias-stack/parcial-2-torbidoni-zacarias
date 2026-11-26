import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "react-toastify"
import { crearReceta } from "../services/recetas.service.js"
import { recetaSchema } from "../schemas/receta.js"
import { validarConZod } from "../schemas/validarConZod.js"

export default function NuevaReceta() {
  const navigate = useNavigate()
  const [errores, setErrores] = useState({})
  const [form, setForm] = useState({
    name: "",
    country: "",
    category: "",
    type: "",
    difficulty: "",
    prepTime: "",
    cookTime: "",
    image: "",
    recetaUrl: "",
    description: "",
    tags: "",
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    if (errores[name]) {
      setErrores({ ...errores, [name]: null })
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const payload = {
      name: form.name,
      country: form.country,
      category: form.category,
      type: form.type,
      difficulty: form.difficulty,
      prepTime: form.prepTime === "" ? NaN : Number(form.prepTime),
      cookTime: form.cookTime === "" ? NaN : Number(form.cookTime),
      image: form.image,
      recetaUrl: form.recetaUrl,
      description: form.description,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    }

    const { ok, data, errores: erroresZod } = validarConZod(recetaSchema, payload)
    if (!ok) {
      setErrores(erroresZod)
      toast.error("Revisá los campos marcados en el formulario")
      return
    }

    try {
      await crearReceta(data)
      toast.success("Receta creada correctamente")
      navigate("/recetas")
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div>
      <div className="mb-4">
        <Link to="/recetas" className="text-decoration-none text-danger fw-semibold">
          <i className="bi bi-arrow-left"></i> Volver a todas las recetas
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 bg-danger-subtle">
        <div className="card-body p-4 p-lg-5">
          <div className="mb-4">
            <h1 className="fw-bold text-dark mb-2">Nueva receta</h1>
            <p className="text-secondary mb-0">Completá los datos para agregar una nueva receta.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-4">
              <div className="col-12">
                <label htmlFor="name" className="form-label fw-semibold">Plato</label>
                <input
                  type="text"
                  className={`form-control rounded-3 ${errores.name ? "is-invalid" : ""}`}
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ej. Ramen"
                />
                {errores.name && <div className="invalid-feedback">{errores.name}</div>}
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="country" className="form-label fw-semibold">País de origen</label>
                <input
                  type="text"
                  className={`form-control rounded-3 ${errores.country ? "is-invalid" : ""}`}
                  id="country"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  placeholder="Ej. Japón"
                />
                {errores.country && <div className="invalid-feedback">{errores.country}</div>}
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="category" className="form-label fw-semibold">Tipo de plato</label>
                <select
                  className={`form-select rounded-3 ${errores.category ? "is-invalid" : ""}`}
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="">Seleccionar...</option>
                  <option value="Plato principal">Plato Principal</option>
                  <option value="Guarnición">Guarnición</option>
                  <option value="Sopa">Sopa</option>
                  <option value="Snack">Snack</option>
                  <option value="Arroz">Arroz</option>
                  <option value="Curry">Curry</option>
                  <option value="Desayuno">Desayuno</option>
                </select>
                {errores.category && <div className="invalid-feedback">{errores.category}</div>}
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="type" className="form-label fw-semibold">Tipo</label>
                <select
                  className={`form-select rounded-3 ${errores.type ? "is-invalid" : ""}`}
                  id="type"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  <option value="">Seleccionar...</option>
                  <option value="Vegetariano">Vegetariano</option>
                  <option value="No Vegetariano">No Vegetariano</option>
                </select>
                {errores.type && <div className="invalid-feedback">{errores.type}</div>}
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="difficulty" className="form-label fw-semibold">Dificultad</label>
                <select
                  className={`form-select rounded-3 ${errores.difficulty ? "is-invalid" : ""}`}
                  id="difficulty"
                  name="difficulty"
                  value={form.difficulty}
                  onChange={handleChange}
                >
                  <option value="">Seleccionar...</option>
                  <option value="Fácil">Fácil</option>
                  <option value="Media">Media</option>
                  <option value="Difícil">Difícil</option>
                </select>
                {errores.difficulty && <div className="invalid-feedback">{errores.difficulty}</div>}
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="prepTime" className="form-label fw-semibold">Tiempo de preparación</label>
                <div className="input-group has-validation">
                  <input
                    type="number"
                    className={`form-control rounded-start-3 ${errores.prepTime ? "is-invalid" : ""}`}
                    id="prepTime"
                    name="prepTime"
                    value={form.prepTime}
                    onChange={handleChange}
                    min="0"
                    placeholder="Ej. 15"
                  />
                  <span className="input-group-text rounded-end-3">min</span>
                  {errores.prepTime && <div className="invalid-feedback">{errores.prepTime}</div>}
                </div>
              </div>

              <div className="col-12 col-md-6">
                <label htmlFor="cookTime" className="form-label fw-semibold">Tiempo de cocción</label>
                <div className="input-group has-validation">
                  <input
                    type="number"
                    className={`form-control rounded-start-3 ${errores.cookTime ? "is-invalid" : ""}`}
                    id="cookTime"
                    name="cookTime"
                    value={form.cookTime}
                    onChange={handleChange}
                    min="0"
                    placeholder="Ej. 30"
                  />
                  <span className="input-group-text rounded-end-3">min</span>
                  {errores.cookTime && <div className="invalid-feedback">{errores.cookTime}</div>}
                </div>
              </div>

              <div className="col-12">
                <label htmlFor="image" className="form-label fw-semibold">Imagen del plato</label>
                <input
                  type="text"
                  className="form-control rounded-3"
                  id="image"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="/img/... o https://..."
                />
              </div>

              <div className="col-12">
                <label htmlFor="recetaUrl" className="form-label fw-semibold">Link a la receta</label>
                <input
                  type="url"
                  className="form-control rounded-3"
                  id="recetaUrl"
                  name="recetaUrl"
                  value={form.recetaUrl}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>

              <div className="col-12">
                <label htmlFor="description" className="form-label fw-semibold">Acerca de la receta</label>
                <textarea
                  className={`form-control rounded-3 ${errores.description ? "is-invalid" : ""}`}
                  id="description"
                  name="description"
                  rows="4"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Escribí una breve descripción..."
                ></textarea>
                {errores.description && <div className="invalid-feedback">{errores.description}</div>}
              </div>

              <div className="col-12">
                <label htmlFor="tags" className="form-label fw-semibold">Etiquetas</label>
                <input
                  type="text"
                  className="form-control rounded-3"
                  id="tags"
                  name="tags"
                  value={form.tags}
                  onChange={handleChange}
                  placeholder="Ej. Frito, Crujiente, Japonés"
                />
                <div className="form-text">Separá las etiquetas con comas.</div>
              </div>
            </div>

            <div className="d-flex flex-column flex-sm-row gap-2 justify-content-end mt-5">
              <Link to="/recetas" className="btn btn-outline-danger rounded-pill px-4">Cancelar</Link>
              <button type="submit" className="btn btn-danger rounded-pill px-4">
                <i className="bi bi-plus-circle me-2"></i>Guardar receta
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}