import { apiFetch } from "./api.service.js"

export function loginUsuario(credenciales) {
  return apiFetch("/usuarios/login", {
    method: "POST",
    body: JSON.stringify(credenciales),
  })
}

export function registrarUsuario(datos) {
  return apiFetch("/usuarios", {
    method: "POST",
    body: JSON.stringify(datos),
  })
}

export function getUsuarios() {
  return apiFetch("/usuarios")
}

export function asignarRolUsuario(id, rol) {
  return apiFetch(`/usuarios/${id}/rol`, {
    method: "PATCH",
    body: JSON.stringify({ rol }),
  })
}