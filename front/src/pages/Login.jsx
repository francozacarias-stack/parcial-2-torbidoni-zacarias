import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "react-toastify"
import { useSession } from "../context/SessionContext.jsx"
import { loginUsuario } from "../services/usuarios.service.js"
import { loginSchema } from "../schemas/usuario.js"
import { validarConZod } from "../schemas/validarConZod.js"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errores, setErrores] = useState({})
  const [loading, setLoading] = useState(false)
  const { login } = useSession()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()

    const { ok, data: datosValidados, errores: erroresZod } = validarConZod(loginSchema, {
      email: email.trim(),
      password,
    })

    if (!ok) {
      setErrores(erroresZod)
      toast.error("Revisá los campos marcados en el formulario")
      return
    }

    setLoading(true)
    try {
      const data = await loginUsuario(datosValidados)
      login(data)
      toast.success(`¡Bienvenido, ${data.name || data.username}!`)
      navigate("/recetas")
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6 col-lg-5">
        <div className="card border-0 shadow-sm rounded-4 bg-danger-subtle">
          <div className="card-body p-4 p-lg-5">
            <h1 className="fw-bold text-dark mb-2">Iniciar sesión</h1>
            <p className="text-secondary mb-4">Ingresá con tu cuenta para acceder a Recetas de Asia.</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  className={`form-control rounded-3 ${errores.email ? "is-invalid" : ""}`}
                  id="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errores.email) setErrores({ ...errores, email: null })
                  }}
                  placeholder="ejemplo@correo.com"
                />
                {errores.email && <div className="invalid-feedback">{errores.email}</div>}
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label fw-semibold">Contraseña</label>
                <input
                  type="password"
                  className={`form-control rounded-3 ${errores.password ? "is-invalid" : ""}`}
                  id="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errores.password) setErrores({ ...errores, password: null })
                  }}
                  placeholder="••••••••"
                />
                {errores.password && <div className="invalid-feedback">{errores.password}</div>}
              </div>

              <button type="submit" disabled={loading} className="btn btn-danger rounded-pill w-100 py-2">
                {loading ? "Ingresando..." : "Ingresar"}
              </button>
            </form>

            <p className="text-center text-secondary mt-4 mb-0">
              ¿No tenés cuenta?{" "}
              <Link to="/register" className="text-danger fw-semibold text-decoration-none">
                Registrate acá
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}