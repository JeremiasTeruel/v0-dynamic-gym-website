// Fecha (YYYY-MM-DD) en hora de Argentina, para que el día cambie a las 00:00
// locales y no a las 21:00 por el huso UTC del servidor.
export const ZONA_HORARIA = "America/Argentina/Buenos_Aires"

export const fechaLocal = (d: Date = new Date()) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_HORARIA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d)
