import { useNavigate } from 'react-router-dom'
import { Car, Bell, ChevronDown } from 'lucide-react'
import { UserMenu } from '@/components/molecules/UserMenu/UserMenu'
import { useAuthStore } from '@/store/slices/authSlice'
import { useBranchStore } from '@/store/slices/branchSlice'
import { BRANCHES } from '@/utils/constants'

export const Header = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const { selectedBranch, setSelectedBranch } = useBranchStore()

  // TEMPORAL: Crear usuario mock si no existe (para desarrollo)
  const currentUser = user || {
    id: '1',
    nombre_completo: 'Administrador',
    email: 'admin@collisionpro.com',
    rol: 'Administrador' as const,
    estado: 'Activo' as const,
    ultimo_acceso: new Date(),
    matriz_permisos: {},
  }

  if (!currentUser) return null

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-dark-700 bg-dark-900/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500">
            <Car className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">COLLISION PRO</h1>
            <p className="text-xs text-primary-500">SISTEMA DE GESTIÓN</p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative rounded-lg p-2 hover:bg-dark-800 transition-colors">
            <Bell className="h-5 w-5 text-gray-400" />
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              8
            </span>
          </button>

          {/* Branch Selector */}
          {currentUser.rol === 'Administrador' && (
            <div className="relative">
              <select
                value={selectedBranch || 'all'}
                onChange={(e) => setSelectedBranch(e.target.value === 'all' ? null : e.target.value)}
                className="appearance-none rounded-lg border border-dark-600 bg-dark-800 px-4 py-2 pr-8 text-sm text-gray-100 focus:border-primary-500 focus:outline-none"
              >
                <option value="all">Todas las sucursales</option>
                {BRANCHES.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            </div>
          )}

          {/* User Menu */}
          <UserMenu user={currentUser} onLogout={handleLogout} />
        </div>
      </div>
    </header>
  )
}

