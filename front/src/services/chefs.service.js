import { apiFetch } from "./api.service"

export function getChefs(filtros = {}) {
  const params = new URLSearchParams()
  if (filtros.country) params.append("country", filtros.country)
  if (filtros.name) params.append("name", filtros.name)
  const query = params.toString() ? `?${params.toString()}` : ""
  return apiFetch(`/chefs${query}`)
}

export function getChefById(id) {
  return apiFetch(`/chefs/${id}`)
}

export function createChef(data) {
  return apiFetch("/chefs", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export const crearChef = createChef

export function updateChef(id, data) {
  return apiFetch(`/chefs/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  })
}

export function deleteChef(id) {
  return apiFetch(`/chefs/${id}`, {
    method: "DELETE",
  })
}