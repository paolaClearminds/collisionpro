import { z } from 'zod'

export const vehicleSchema = z.object({
  placa: z.string().min(1, 'La placa es requerida'),
  vin: z.string().optional(),
  marca: z.string().min(1, 'La marca es requerida'),
  modelo: z.string().min(1, 'El modelo es requerido'),
  anio: z.number().min(1900).max(new Date().getFullYear() + 1),
  color: z.string().min(1, 'El color es requerido'),
  descripcion_danos: z.string().optional(),
  id_cliente: z.string().min(1, 'El cliente es requerido'),
  id_seguro: z.string().optional(),
  id_sucursal: z.string().min(1, 'La sucursal es requerida'),
  fecha_ingreso: z.date(),
})

