import { Proforma } from './proforma.types'
import { Vehicle } from './vehicle.types'
import { User } from './user.types'

export type WorkOrderStatus = 'Borrador' | 'Orden Generada' | 'En Proceso' | 'Completada'

export interface WorkOrderItem {
  id: string
  id_orden_trabajo: string
  tipo: 'Mano de Obra' | 'Repuesto' | 'Material' | 'TFT'
  descripcion: string
  cantidad: number
  precio_unitario: number
  subtotal: number
  orden: number
}

export interface WorkOrder {
  id: string
  numero_orden: string
  vehiculo: Vehicle
  proforma_origen?: Proforma
  id_proforma_origen?: string
  estado: WorkOrderStatus
  subtotal: number
  iva: number
  total_original: number
  total_aprobado: number
  diferencia: number
  items: WorkOrderItem[]
  archivos_adjuntos?: string[]
  creado_por: User
  fecha_creacion: Date
  fecha_completado?: Date
  observaciones?: string
  created_at: Date
  updated_at: Date
}

