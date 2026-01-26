import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/slices/authSlice'

export const PrivateRoute = () => {
  const { user, token } = useAuthStore()

  // TEMPORAL: Permitir acceso sin autenticación para desarrollo
  // TODO: Descomentar cuando el backend esté listo
  /*
  if (!user || !token) {
    return <Navigate to="/login" replace />
  }
  */

  // Si no hay usuario, crear uno mock para desarrollo
  if (!user || !token) {
    const mockUser = {
      id: '1',
      nombre_completo: 'Administrador',
      email: 'admin@collisionpro.com',
      rol: 'Administrador' as const,
      estado: 'Activo' as const,
      ultimo_acceso: new Date(),
      matriz_permisos: {},
    }
    useAuthStore.getState().setUser(mockUser as any)
    useAuthStore.getState().setToken('mock-token-dev')
  }

  return <Outlet />
}

