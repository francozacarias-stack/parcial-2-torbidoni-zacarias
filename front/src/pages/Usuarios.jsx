import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { asignarRolUsuario, getUsuarios } from "../services/usuarios.service.js"

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)

  async function cargarUsuarios() {
    try {
      const data = await getUsuarios()
      setUsuarios(data)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarUsuarios()
  }, [])

  async function handleCambiarRol(id, nuevoRol) {
    try {
      await asignarRolUsuario(id, nuevoRol)
      toast.success("Rol actualizado")
      setUsuarios((prev) =>
        prev.map((u) => (u._id === id ? { ...u, rol: nuevoRol } : u))
      )
    } catch (error) {
      toast.error(error.message)
    }
  }

  if (loading) return <p className="text-center text-secondary py-5">Cargando usuarios...</p>

  return (
    <div>
      <div className="mb-4">
        <h1 className="display-5 fw-bold text-dark">Gestión de Usuarios</h1>
        <p className="text-secondary lead">Administrá los roles de acceso al sistema.</p>
      </div>

      <div className="card border-0 shadow-sm rounded-4 bg-danger-subtle">
        <div className="card-body p-4">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 bg-white rounded-3 overflow-hidden">
              <thead className="table-danger">
                <tr>
                  <th>Nombre</th>
                  <th>Usuario</th>
                  <th>Email</th>
                  <th>Rol actual</th>
                  <th>Cambiar rol</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u._id}>
                    <td className="fw-semibold">{u.name}</td>
                    <td>{u.username}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className="badge bg-danger rounded-pill px-3">{u.rol}</span>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm w-auto rounded-pill border-danger"
                        value={u.rol}
                        onChange={(e) => handleCambiarRol(u._id, e.target.value)}
                      >
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                        <option value="superadmin">superadmin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}