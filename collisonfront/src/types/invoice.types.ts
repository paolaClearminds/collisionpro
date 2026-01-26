import { WorkOrder } from './work-order.types'

export type InvoiceStatus = 'Borrador' | 'Emitida' | 'Anulada'

export interface Invoice {
  id: string
  numero_factura: string
  clave_acceso_sri?: string
  orden_trabajo: WorkOrder
  id_orden_trabajo: string
  fecha_emision: Date
  subtotal_servicios: number
  subtotal_bienes: number
  iva: number
  total_cobrar: number
  estado: InvoiceStatus
  xml_generado?: string
  pdf_generado_url?: string
  numero_autorizacion_sri?: string
  fecha_autorizacion_sri?: Date
  forma_pago?: string
  observaciones?: string
  created_at: Date
  updated_at: Date
}

