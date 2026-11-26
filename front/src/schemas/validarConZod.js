export function validarConZod(schema, data) {
    const result = schema.safeParse(data)
    if (result.success) return { ok: true, data: result.data, errores: {} }
  
    const errores = {}
    for (const issue of result.error.issues) {
      const campo = issue.path[0]
      if (campo && !errores[campo]) {
        errores[campo] = issue.message
      }
    }
    return { ok: false, errores }
  }