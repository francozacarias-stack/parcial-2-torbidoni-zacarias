import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router"
import { getChefById, updateChef } from "../services/chefs.service"
import { toast } from "react-toastify"
import { chefSchema } from "../schemas/chef.js"
import { validarConZod } from "../schemas/validarConZod.js"

export default function EditarChef() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: "",
    country: "",
    specialty: "",
    age: "",
    stars: "No",
    book: "",
    image: "",
  })
  const [errores, setErrores] = useState({})
  const [loading, setLoading] = useState(true)
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    getChefById(id)
      .then((data) => {
        setForm({
          name: data.name || "",
          country: data.country || "",
          specialty: data.specialty || "",
          age: data.age ?? "",
          stars: data.stars === "Sí" ? "Sí" : "No",
          book: data.book || "",
          image: data.image || "",
        })
      })
      .catch((err) => {
        toast.error(err.message || "Error al cargar el chef")
        navigate("/chefs")
      })
      .finally(() => setLoading(false))
  }, [id, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({
      ...form,
      [name]: value,
    })
    if (errores[name]) {
      setErrores({ ...errores, [name]: "" })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const payload = {
      name: form.name,
      country: form.country,
      specialty: form.specialty,
      age: form.age === "" ? NaN : Number(form.age),
      stars: form.stars,
      book: form.book || "",
      image: form.image || "",
    }

    const { ok, data, errores: erroresZod } = validarConZod(chefSchema, payload)
    if (!ok) {
      setErrores(erroresZod)
      toast.error("Revisá los campos marcados en el formulario")
      return
    }

    setGuardando(true)
    try {
      await updateChef(id, data)
      toast.success("Chef actualizado correctamente")
      navigate("/chefs")
    } catch (err) {
      toast.error(err.message || "Error al actualizar el chef")
    } finally {
      setGuardando(false)
    }
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-danger" role="status" />
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="bg-danger-subtle p-4 p-md-5 rounded-4 shadow-sm">
            <h1 className="fw-bold mb-1">Editar Chef</h1>
            <p className="text-muted mb-4">Modificá los datos del chef seleccionado.</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label fw-semibold">Nombre completo</label>
                <input
                  type="text"
                  name="name"
                  className={`form-control rounded-3 ${errores.name ? "is-invalid" : ""}`}
                  value={form.name}
                  onChange={handleChange}
                />
                {errores.name && <div className="invalid-feedback">{errores.name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">País</label>
                <input
                  type="text"
                  name="country"
                  className={`form-control rounded-3 ${errores.country ? "is-invalid" : ""}`}
                  value={form.country}
                  onChange={handleChange}
                />
                {errores.country && <div className="invalid-feedback">{errores.country}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Plato de especialidad</label>
                <input
                  type="text"
                  name="specialty"
                  className={`form-control rounded-3 ${errores.specialty ? "is-invalid" : ""}`}
                  value={form.specialty}
                  onChange={handleChange}
                />
                {errores.specialty && <div className="invalid-feedback">{errores.specialty}</div>}
              </div>

              <div className="row g-3 mb-3">
                <div className="col-6">
                  <label className="form-label fw-semibold">Edad</label>
                  <input
                    type="number"
                    name="age"
                    className={`form-control rounded-3 ${errores.age ? "is-invalid" : ""}`}
                    value={form.age}
                    onChange={handleChange}
                  />
                  {errores.age && <div className="invalid-feedback">{errores.age}</div>}
                </div>

                <div className="col-6">
                  <label className="form-label fw-semibold">Estrellas Michelin</label>
                  <select
                    name="stars"
                    className={`form-select rounded-3 ${errores.stars ? "is-invalid" : ""}`}
                    value={form.stars}
                    onChange={handleChange}
                  >
                    <option value="Sí">Sí</option>
                    <option value="No">No</option>
                  </select>
                  {errores.stars && <div className="invalid-feedback">{errores.stars}</div>}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">URL de la imagen</label>
                <input
                  type="text"
                  name="image"
                  className="form-control rounded-3"
                  value={form.image}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">URL del libro (opcional)</label>
                <input
                  type="text"
                  name="book"
                  className="form-control rounded-3"
                  value={form.book}
                  onChange={handleChange}
                />
              </div>

              <div className="d-flex gap-2">
                <button
                  type="submit"
                  disabled={guardando}
                  className="btn btn-danger rounded-pill px-4 fw-semibold flex-grow-1"
                >
                  {guardando ? "Guardando..." : "Guardar cambios"}
                </button>
                <Link to="/chefs" className="btn btn-outline-danger rounded-pill px-4">
                  Cancelar
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}