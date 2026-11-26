import { createContext, useContext, useState } from "react"

const SessionContext = createContext()

export function useSession() {
  return useContext(SessionContext)
}

export function SessionProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user")
    return saved ? JSON.parse(saved) : null
  })

  const [token, setToken] = useState(() => localStorage.getItem("token") || null)

  function login(userData) {
    setUser(userData)
    setToken(userData.token)
    localStorage.setItem("user", JSON.stringify(userData))
    localStorage.setItem("token", userData.token)
  }

  function logout() {
    setUser(null)
    setToken(null)
    localStorage.removeItem("user")
    localStorage.removeItem("token")
  }

  function isAdmin() {
    return user?.rol === "admin" || user?.rol === "superadmin"
  }

  function isSuperAdmin() {
    return user?.rol === "superadmin"
  }

  return (
    <SessionContext.Provider value={{ user, token, login, logout, isAdmin, isSuperAdmin }}>
      {children}
    </SessionContext.Provider>
  )
}