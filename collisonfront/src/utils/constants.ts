export const ROLES = ['Administrador', 'Asesor', 'Técnico'] as const

export const VEHICLE_STATUS = [
  'Pendiente',
  'En Proceso',
  'En Reparación',
  'Control de Calidad',
  'Listo para Entrega',
  'Entregado',
  'Recepción',
  'En Proforma',
  'Esperando Seguro',
  'Orden Generada',
] as const

export const PROFORMA_STATUS = [
  'Borrador',
  'Enviado a Seguro',
  'Procesado por Seguro',
  'Pendiente',
  'Aprobada',
  'Rechazada',
] as const

export const WORK_ORDER_STATUS = [
  'Borrador',
  'Orden Generada',
  'En Proceso',
  'Completada',
] as const

export const INVOICE_STATUS = ['Borrador', 'Emitida', 'Anulada'] as const

export const EXPENSE_STATUS = ['Pendiente', 'Pagado'] as const

export const ITEM_TYPES = ['Mano de Obra', 'Repuesto', 'Material', 'TFT'] as const

export const BRANCHES = ['Quito Norte', 'Quito Sur', 'Guayaquil'] as const

export const KANBAN_STAGES = [
  'Recepción',
  'En Proforma',
  'Esperando Seguro',
  'Orden Generada',
  'En Reparación',
  'Control de Calidad',
  'Listo para Entrega',
  'Facturado',
  'Entregado',
] as const

