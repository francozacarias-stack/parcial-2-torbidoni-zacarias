import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "react-toastify"
import { registrarUsuario } from "../services/usuarios.service.js"
import { usuarioSchema } from "../schemas/usuario.js"
import { validarConZod } from "../schemas/validarConZod.js"

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    passwordConfirm: "",
  })
  const [errores, setErrores] = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    if (errores[name]) setErrores({ ...errores, [name]: null })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const { ok, data: datosValidados, errores: erroresZod } = validarConZod(usuarioSchema, form)
    if (!ok) {
      setErrores(erroresZod)
      toast.error("Revisá los campos marcados en el formulario")
      return
    }

    setLoading(true)
    try {
      await registrarUsuario(datosValidados)
      toast.success("Usuario registrado correctamente. Ya podés iniciar sesión.")
      navigate("/login")
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-7 col-lg-6">
        <div className="card border-0 shadow-sm rounded-4 bg-danger-subtle">
          <div className="card-body p-4 p-lg-5">
            <h1 className="fw-bold text-dark mb-2">Crear cuenta</h1>
            <p className="text-secondary mb-4">Completá tus datos para registrarte.</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label htmlFor="name" className="form-label fw-semibold">Nombre completo</label>
                  <input type="text" className={`form-control rounded-3 ${errores.name ? "is-invalid" : ""}`} id="name" name="name" value={form.name} onChange={handleChange} />
                  {errores.name && <div className="invalid-feedback">{errores.name}</div>}
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="username" className="form-label fw-semibold">Usuario</label>
                  <input type="text" className={`form-control rounded-3 ${errores.username ? "is-invalid" : ""}`} id="username" name="username" value={form.username} onChange={handleChange} />
                  {errores.username && <div className="invalid-feedback">{errores.username}</div>}
                </div>
                <div className="col-12">
                  <label htmlFor="email" className="form-label fw-semibold">Email</label>
                  <input type="email" className={`form-control rounded-3 ${errores.email ? "is-invalid" : ""}`} id="email" name="email" value={form.email} onChange={handleChange} />
                  {errores.email && <div className="invalid-feedback">{errores.email}</div>}
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="password" className="form-label fw-semibold">Contraseña</label>
                  <input type="password" className={`form-control rounded-3 ${errores.password ? "is-invalid" : ""}`} id="password" name="password" value={form.password} onChange={handleChange} />
                  {errores.password && <div className="invalid-feedback">{errores.password}</div>}
                  <div className="form-text">Mín. 8 caracteres, mayúscula, minúscula, número y símbolo (@#!~%/()=).</div>
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="passwordConfirm" className="form-label fw-semibold">Confirmar contraseña</label>
                  <input type="password" className={`form-control rounded-3 ${errores.passwordConfirm ? "is-invalid" : ""}`} id="passwordConfirm" name="passwordConfirm" value={form.passwordConfirm} onChange={handleChange} />
                  {errores.passwordConfirm && <div className="invalid-feedback">{errores.passwordConfirm}</div>}
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn btn-danger rounded-pill w-100 py-2 mt-4">
                {loading ? "Registrando..." : "Registrarse"}
              </button>
            </form>

            <p className="text-center text-secondary mt-4 mb-0">
              ¿Ya tenés cuenta?{" "}
              <Link to="/login" className="text-danger fw-semibold text-decoration-none">
                Iniciá sesión
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}