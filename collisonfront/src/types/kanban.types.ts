export interface KanbanStage {
  id: string
  nombre_etapa: string
  orden: number
  color: string
  icono?: string
  activo: boolean
  created_at: Date
  updated_at: Date
}

