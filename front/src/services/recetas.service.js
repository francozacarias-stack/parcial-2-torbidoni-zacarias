import { apiFetch } from "./api.service.js"

export function getRecetas(filtros = {}) {
  const params = new URLSearchParams()
  Object.entries(filtros).forEach(([key, value]) => {
    if (value !== "" && value !== null && value !== undefined) {
      params.append(key, value)
    }
  })
  const query = params.toString()
  return apiFetch(`/recetas${query ? `?${query}` : ""}`)
}

export function getRecetaById(id) {
  return apiFetch(`/recetas/${id}`)
}

export function crearReceta(data) {
  return apiFetch("/recetas", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export function editarReceta(id, data) {
  return apiFetch(`/recetas/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  })
}

export function eliminarReceta(id) {
  return apiFetch(`/recetas/${id}`, {
    method: "DELETE",
  })
}