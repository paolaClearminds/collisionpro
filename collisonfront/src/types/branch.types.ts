export interface Branch {
  id: string
  nombre: string
  direccion?: string
  telefono?: string
  email?: string
  activo: boolean
  created_at: Date
  updated_at: Date
}

