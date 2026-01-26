import { Vehicle } from './vehicle.types'

export interface ReportFilters {
  sucursal?: string
  fecha_inicio?: Date
  fecha_fin?: Date
  estado?: string
  tipo_informe?: string
}

export interface VehicleReport {
  placa: string
  cliente: string
  seguro_broker: string
  mano_obra_vendida: number
  repuestos_vendidos: number
  tft_vendido: number
  utilidad: number
}

export interface BranchReport {
  sucursal: string
  vehiculos: VehicleReport[]
  total_reparados: number
  total_ingresos: number
  total_gastos: number
  utilidad: number
}

export interface ProfitabilityReport {
  vehiculo_id: string
  placa: string
  cliente: string
  ingresos: number
  gastos: number
  diferencia: number
  margen: number
  rentable: boolean
}

