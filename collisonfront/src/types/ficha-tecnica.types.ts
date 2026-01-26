export interface FichaTecnica {
  id: string
  id_vehiculo: string
  partes_afectadas: string[]
  radio_funciona: boolean
  llantas_estado: string
  documentos_completos: boolean
  observaciones?: string
  bitacora_llegada?: string
  created_at: Date
  updated_at: Date
}

