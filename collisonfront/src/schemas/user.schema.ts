import { z } from 'zod'

export const userSchema = z.object({
  nombre_completo: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres').optional(),
  rol: z.enum(['Administrador', 'Asesor', 'Técnico']),
  sucursal_asignada: z.string().optional(),
  estado: z.enum(['Activo', 'Inactivo']).default('Activo'),
})

