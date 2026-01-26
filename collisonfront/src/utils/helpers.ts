export const generateProformaNumber = (): string => {
  const year = new Date().getFullYear()
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0')
  return `PRO-${year}-${random}`
}

export const generateInvoiceNumber = (): string => {
  const year = new Date().getFullYear()
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0')
  return `FAC-${year}-${random}`
}

export const generateWorkOrderNumber = (proformaNumber: string): string => {
  return `${proformaNumber}-A`
}

export const calculateIVA = (subtotal: number, ivaRate: number = 0.12): number => {
  return subtotal * ivaRate
}

export const calculateProfitability = (
  ingresos: number,
  gastos: number
): { diferencia: number; margen: number } => {
  const diferencia = ingresos - gastos
  const margen = ingresos > 0 ? (diferencia / ingresos) * 100 : 0
  return { diferencia, margen }
}

export const generateClaveAccesoSRI = (): string => {
  // Genera una clave de acceso SRI de 49 dígitos (simulado)
  return Array.from({ length: 49 }, () => Math.floor(Math.random() * 10)).join('')
}

