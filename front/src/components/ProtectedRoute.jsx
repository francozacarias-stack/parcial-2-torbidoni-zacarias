import { Navigate } from "react-router"
import { useSession } from "../context/SessionContext.jsx"

export default function ProtectedRoute({ children, roles }) {
  const { user } = useSession()

  if (!user) return <Navigate to="/login" replace />

  if (roles && !roles.includes(user.rol)) {
    return <Navigate to="/recetas" replace />
  }

  return children
}