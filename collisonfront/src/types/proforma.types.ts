import { Vehicle } from './vehicle.types'
import { User } from './user.types'

export type ProformaStatus =
  | 'Borrador'
  | 'Enviado a Seguro'
  | 'Procesado por Seguro'
  | 'Pendiente'
  | 'Aprobada'
  | 'Rechazada'

export type ItemType = 'Mano de Obra' | 'Repuesto' | 'Material' | 'TFT'

export interface ProformaItem {
  id: string
  id_proforma: string
  tipo: ItemType
  descripcion: string
  cantidad: number
  precio_unitario: number
  descuento_porcentaje: number
  subtotal: number
  orden: number
}

export interface Proforma {
  id: string
  numero_proforma: string
  vehiculo: Vehicle
  version: number
  estado: ProformaStatus
  subtotal: number
  descuento_total: number
  iva: number
  total_final: number
  items: ProformaItem[]
  es_version_ajustada: boolean
  id_proforma_original?: string
  proforma_original?: Proforma
  creado_por: User
  fecha_creacion: Date
  fecha_envio_seguro?: Date
  fecha_procesamiento?: Date
  observaciones?: string
  created_at: Date
  updated_at: Date
}

