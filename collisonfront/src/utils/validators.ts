export const isValidEcuadorianID = (id: string): boolean => {
  if (!id) return false
  const cleanId = id.replace(/[-\s]/g, '')
  return /^\d{10}$/.test(cleanId)
}

export const isValidRUC = (ruc: string): boolean => {
  if (!ruc) return false
  const cleanRuc = ruc.replace(/[-\s]/g, '')
  return /^\d{13}$/.test(cleanRuc)
}

export const isValidPlate = (plate: string): boolean => {
  if (!plate) return false
  const cleanPlate = plate.replace(/[-\s]/g, '').toUpperCase()
  // Formato: ABC-1234 o ABC1234
  return /^[A-Z]{3}-?\d{4}$/.test(cleanPlate)
}

export const validateClaveAccesoSRI = (clave: string): boolean => {
  if (!clave) return false
  return /^\d{49}$/.test(clave)
}

export const isValidEmail = (email: string): boolean => {
  if (!email) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const isValidVIN = (vin: string): boolean => {
  if (!vin) return false
  return /^[A-HJ-NPR-Z0-9]{17}$/i.test(vin)
}

