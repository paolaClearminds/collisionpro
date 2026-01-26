import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { Car } from 'lucide-react'
import { Button } from '@/components/atoms/Button/Button'
import { useAuthStore } from '@/store/slices/authSlice'
import { loginSchema } from '@/schemas/auth.schema'
import { LoginCredentials } from '@/types'
import { authService } from '@/services/auth/authService'
import toast from 'react-hot-toast'

type LoginFormData = z.infer<typeof loginSchema>

export const LoginForm = () => {
  const navigate = useNavigate()
  const { setUser, setToken } = useAuthStore()

  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    // TEMPORAL: Login simulado para desarrollo sin backend
    // TODO: Descomentar cuando el backend esté listo
    /*
    try {
      const response = await authService.login(data as LoginCredentials)
      setUser(response.user)
      setToken(response.token)
      toast.success('Bienvenido a COLLISION PRO')
      navigate('/')
    } catch (error) {
      toast.error('Credenciales incorrectas')
    }
    */

    // Login simulado con credenciales de prueba
    const mockUsers = {
      'admin@collisionpro.com': {
        id: '1',
        nombre_completo: 'Administrador',
        email: 'admin@collisionpro.com',
        rol: 'Administrador' as const,
        estado: 'Activo' as const,
        ultimo_acceso: new Date(),
        matriz_permisos: {},
      },
      'asesor1@collisionpro.com': {
        id: '2',
        nombre_completo: 'Asesor Quito Norte',
        email: 'asesor1@collisionpro.com',
        rol: 'Asesor' as const,
        estado: 'Activo' as const,
        ultimo_acceso: new Date(),
        sucursal_asignada: {
          id: '1',
          nombre: 'Quito Norte',
          activo: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        matriz_permisos: {},
      },
    }

    const mockUser = mockUsers[data.email as keyof typeof mockUsers]

    if (mockUser && data.password === 'password') {
      setUser(mockUser as any)
      setToken('mock-token-' + Date.now())
      toast.success('Bienvenido a COLLISION PRO')
      navigate('/')
    } else {
      toast.error('Credenciales incorrectas')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 p-4">
      <div className="w-full max-w-md">
        <div className="card border-primary-500/30 shadow-lg shadow-primary-500/10">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-primary-500">
              <Car className="h-10 w-10 text-white" />
            </div>
            <h1 className="mb-2 text-3xl font-bold text-primary-400">
              COLLISION PRO
            </h1>
            <p className="text-sm text-gray-400">
              Sistema de Gestión de Reparaciones
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Email
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="tu@email.com"
                className="w-full rounded-lg border border-dark-600 bg-dark-800 px-4 py-2 text-gray-100 placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Contraseña
              </label>
              <input
                {...register('password')}
                type="password"
                placeholder="********"
                className="w-full rounded-lg border border-dark-600 bg-dark-800 px-4 py-2 text-gray-100 placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full"
              isLoading={isSubmitting}
            >
              Ingresar al Sistema
            </Button>
          </form>

          {/* Test Credentials */}
          <div className="mt-8 border-t border-dark-700 pt-6">
            <p className="mb-4 text-center text-sm font-medium text-gray-400">
              Credenciales de prueba
            </p>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-400">Administrador:</span>
                <p className="text-gray-300">
                  admin@collisionpro.com / password
                </p>
              </div>
              <div>
                <span className="text-gray-400">Asesor:</span>
                <p className="text-gray-300">
                  asesor1@collisionpro.com / password
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

