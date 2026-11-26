import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "react-toastify"
import { crearChef } from "../services/chefs.service.js"
import { chefSchema } from "../schemas/chef.js"
import { validarConZod } from "../schemas/validarConZod.js"

export default function NuevoChef() {
  const navigate = useNavigate()
  const [errores, setErrores] = useState({})
  const [form, setForm] = useState({
    name: "",
    country: "",
    specialty: "",
    age: "",
    stars: "No",
    image: "",
    book: "",
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    if (errores[name]) setErrores({ ...errores, [name]: null })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const payload = {
      name: form.name,
      country: form.country,
      specialty: form.specialty,
      age: form.age === "" ? NaN : Number(form.age),
      stars: form.stars,
      image: form.image || "",
      book: form.book || "",
    }

    const { ok, data, errores: erroresZod } = validarConZod(chefSchema, payload)
    if (!ok) {
      setErrores(erroresZod)
      toast.error("Revisá los campos marcados en el formulario")
      return
    }

    try {
      await crearChef(data)
      toast.success("Chef agregado al directorio")
      navigate("/chefs")
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div>
      <div className="mb-4">
        <Link to="/chefs" className="text-decoration-none text-danger fw-semibold">
          <i className="bi bi-arrow-left"></i> Volver a los Chefs
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 bg-danger-subtle">
        <div className="card-body p-4 p-lg-5">
          <div className="mb-4">
            <h1 className="fw-bold text-dark mb-2">Nuevo Chef</h1>
            <p className="text-secondary mb-0">Completá los datos para agregar un nuevo Chef.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-4">
              <div className="col-12">
                <label htmlFor="name" className="form-label fw-semibold">Nombre</label>
                <input type="text" className={`form-control rounded-3 ${errores.name ? "is-invalid" : ""}`} id="name" name="name" value={form.name} onChange={handleChange} placeholder="Ej. Martitegui" />
                {errores.name && <div className="invalid-feedback">{errores.name}</div>}
              </div>
              <div className="col-12">
                <label htmlFor="country" className="form-label fw-semibold">País de origen</label>
                <input type="text" className={`form-control rounded-3 ${errores.country ? "is-invalid" : ""}`} id="country" name="country" value={form.country} onChange={handleChange} placeholder="Ej. Argentina" />
                {errores.country && <div className="invalid-feedback">{errores.country}</div>}
              </div>
              <div className="col-12">
                <label htmlFor="specialty" className="form-label fw-semibold">Plato de Especialidad</label>
                <input type="text" className={`form-control rounded-3 ${errores.specialty ? "is-invalid" : ""}`} id="specialty" name="specialty" value={form.specialty} onChange={handleChange} placeholder="Ej. Milanesa" />
                {errores.specialty && <div className="invalid-feedback">{errores.specialty}</div>}
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="age" className="form-label fw-semibold">Edad</label>
                <input type="number" className={`form-control rounded-3 ${errores.age ? "is-invalid" : ""}`} id="age" name="age" value={form.age} onChange={handleChange} placeholder="Ej. 35" />
                {errores.age && <div className="invalid-feedback">{errores.age}</div>}
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="stars" className="form-label fw-semibold">¿Tiene estrellas Michelín?</label>
                <select className={`form-select rounded-3 ${errores.stars ? "is-invalid" : ""}`} id="stars" name="stars" value={form.stars} onChange={handleChange}>
                  <option value="Sí">Sí</option>
                  <option value="No">No</option>
                </select>
                {errores.stars && <div className="invalid-feedback">{errores.stars}</div>}
              </div>
              <div className="col-12">
                <label htmlFor="image" className="form-label fw-semibold">Imagen del Chef</label>
                <input type="text" className="form-control rounded-3" id="image" name="image" value={form.image} onChange={handleChange} placeholder="/img/... o https://..." />
              </div>
              <div className="col-12">
                <label htmlFor="book" className="form-label fw-semibold">Link a su libro</label>
                <input type="url" className="form-control rounded-3" id="book" name="book" value={form.book} onChange={handleChange} placeholder="https://..." />
              </div>
            </div>

            <div className="d-flex flex-column flex-sm-row gap-2 justify-content-end mt-5">
              <Link to="/chefs" className="btn btn-outline-danger rounded-pill px-4">Cancelar</Link>
              <button type="submit" className="btn btn-danger rounded-pill px-4">
                <i className="bi bi-plus-circle me-2"></i>Añadir Chef
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}