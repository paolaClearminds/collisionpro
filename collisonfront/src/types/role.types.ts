export interface Role {
  id: string
  nombre_rol: string
  descripcion?: string
  matriz_permisos: Record<string, boolean>
  activo: boolean
  created_at: Date
  updated_at: Date
}

export interface Permission {
  id: string
  nombre: string
  descripcion?: string
  modulo: string
}

