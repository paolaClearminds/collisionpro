export interface Insurance {
  id: string
  nombre: string
  tipo: 'Seguro' | 'Broker'
  telefono?: string
  email?: string
  activo: boolean
  created_at: Date
  updated_at: Date
}

