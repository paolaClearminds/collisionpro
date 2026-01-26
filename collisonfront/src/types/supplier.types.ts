export interface Supplier {
  id: string
  nombre: string
  tipo: 'Proveedor' | 'Trabajador'
  telefono?: string
  email?: string
  direccion?: string
  activo: boolean
  created_at: Date
  updated_at: Date
}

