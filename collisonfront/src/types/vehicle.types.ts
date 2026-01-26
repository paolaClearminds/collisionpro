import { Client } from './client.types'
import { Insurance } from './insurance.types'
import { Branch } from './branch.types'
import { KanbanStage } from './kanban.types'

export type VehicleStatus =
  | 'Pendiente'
  | 'En Proceso'
  | 'En Reparación'
  | 'Control de Calidad'
  | 'Listo para Entrega'
  | 'Entregado'
  | 'Recepción'
  | 'En Proforma'
  | 'Esperando Seguro'
  | 'Orden Generada'

export interface Vehicle {
  id: string
  placa: string
  vin?: string
  marca: string
  modelo: string
  anio: number
  color: string
  descripcion_danos?: string
  estado_global: VehicleStatus
  id_etapa_kanban_actual?: string
  etapa_kanban_actual?: KanbanStage
  fecha_ingreso: Date
  fecha_salida?: Date
  cliente: Client
  seguro?: Insurance
  sucursal: Branch
  balance?: number
  created_at: Date
  updated_at: Date
}

