export type MultimediaType = 'imagen' | 'video' | 'documento'

export interface Multimedia {
  id: string
  id_vehiculo: string
  tipo: MultimediaType
  url: string
  nombre_archivo: string
  tamaño: number
  descripcion?: string
  created_at: Date
}

