import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router"
import { ToastContainer } from "react-toastify"

import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "bootstrap-icons/font/bootstrap-icons.css"
import "react-toastify/dist/ReactToastify.css"

import { SessionProvider } from "./context/SessionContext.jsx"
import Layout from "./components/Layout.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"

import Home from "./pages/Home.jsx"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import Recetas from "./pages/Recetas.jsx"
import RecetaDetail from "./pages/RecetaDetail.jsx"
import NuevaReceta from "./pages/NuevaReceta.jsx"
import EditarReceta from "./pages/EditarReceta.jsx"
import Chefs from "./pages/Chefs.jsx"
import NuevoChef from "./pages/NuevoChef.jsx"
import EditarChef from "./pages/EditarChef.jsx"
import Usuarios from "./pages/Usuarios.jsx"
import Error404 from "./pages/Error404.jsx"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "recetas",
        element: (
          <ProtectedRoute>
            <Recetas />
          </ProtectedRoute>
        ),
      },
      {
        path: "recetas/:id",
        element: (
          <ProtectedRoute>
            <RecetaDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: "recetas/nueva",
        element: (
          <ProtectedRoute roles={["admin", "superadmin"]}>
            <NuevaReceta />
          </ProtectedRoute>
        ),
      },
      {
        path: "recetas/editar/:id",
        element: (
          <ProtectedRoute roles={["admin", "superadmin"]}>
            <EditarReceta />
          </ProtectedRoute>
        ),
      },
      {
        path: "chefs",
        element: (
          <ProtectedRoute>
            <Chefs />
          </ProtectedRoute>
        ),
      },
      {
        path: "chefs/nuevo",
        element: (
          <ProtectedRoute roles={["admin", "superadmin"]}>
            <NuevoChef />
          </ProtectedRoute>
        ),
      },
      {
        path: "chefs/editar/:id",
        element: (
          <ProtectedRoute roles={["admin", "superadmin"]}>
            <EditarChef />
          </ProtectedRoute>
        ),
      },
      {
        path: "usuarios",
        element: (
          <ProtectedRoute roles={["superadmin"]}>
            <Usuarios />
          </ProtectedRoute>
        ),
      },
      {
        path: "*",
        element: <Error404 />,
      },
    ],
  },
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SessionProvider>
      <RouterProvider router={router} />
      <ToastContainer position="bottom-right" autoClose={3000} />
    </SessionProvider>
  </StrictMode>
)