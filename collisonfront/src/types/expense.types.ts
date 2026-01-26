import { Vehicle } from './vehicle.types'
import { Supplier } from './supplier.types'

export type ExpenseStatus = 'Pendiente' | 'Pagado'
export type ExpenseType = 'Material' | 'Repuesto' | 'Mano de Obra' | 'TFT'

export interface ExpenseItem {
  id: string
  id_gasto: string
  descripcion: string
  cantidad: number
  precio_unitario: number
  subtotal: number
  orden: number
}

export interface Expense {
  id: string
  numero_orden: string
  vehiculo?: Vehicle
  id_vehiculo?: string
  concepto: string
  tipo: ExpenseType
  proveedor_trabajador: Supplier
  fecha: Date
  monto: number
  estado: ExpenseStatus
  items: ExpenseItem[]
  archivos_adjuntos?: string[]
  created_at: Date
  updated_at: Date
}

