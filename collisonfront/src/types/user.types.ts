import { Branch } from './branch.types'

export interface User {
  id: string
  nombre_completo: string
  email: string
  rol: 'Administrador' | 'Asesor' | 'Técnico'
  sucursal_asignada?: Branch
  avatar_url?: string
  estado: 'Activo' | 'Inactivo'
  ultimo_acceso: Date
  matriz_permisos?: Record<string, boolean>
}

