export interface Client {
  id: string
  nombre_completo: string
  tipo_documento: 'Cédula' | 'RUC' | 'Pasaporte'
  numero_documento: string
  telefono?: string
  email?: string
  direccion?: string
  created_at: Date
  updated_at: Date
}

