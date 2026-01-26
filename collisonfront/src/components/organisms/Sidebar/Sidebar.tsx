import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Car,
  FileText,
  ClipboardList,
  ShoppingCart,
  DollarSign,
  Grid3x3,
  BarChart3,
  Plus,
  Users,
  LogOut,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { useAuthStore } from '@/store/slices/authSlice'
import { ROUTES } from '@/routes/routes'

interface NavItem {
  icon: typeof LayoutDashboard
  label: string
  path: string
  roles?: string[]
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: ROUTES.DASHBOARD },
  { icon: Car, label: 'Vehículos', path: ROUTES.VEHICLES },
  { icon: FileText, label: 'Proformas', path: ROUTES.PROFORMAS },
  { icon: ClipboardList, label: 'Órdenes de Trabajo', path: ROUTES.WORK_ORDERS },
  { icon: ShoppingCart, label: 'Gastos / Compras', path: ROUTES.EXPENSES },
  { icon: DollarSign, label: 'Facturación', path: ROUTES.INVOICES, roles: ['Administrador'] },
  { icon: Grid3x3, label: 'Flujo de Trabajo', path: ROUTES.KANBAN, roles: ['Administrador'] },
  { icon: BarChart3, label: 'Informes', path: ROUTES.REPORTS, roles: ['Administrador'] },
  { icon: Plus, label: 'Diagnóstico', path: ROUTES.DIAGNOSIS, roles: ['Administrador'] },
  { icon: Users, label: 'Acceso y Permisos', path: ROUTES.SETTINGS_USERS, roles: ['Administrador'] },
]

export const Sidebar = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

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

  const filteredNavItems = navItems.filter(
    (item) => !item.roles || item.roles.includes(currentUser.rol)
  )

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r border-dark-700 bg-dark-900">
      <nav className="flex h-full flex-col p-4">
        <div className="flex-1 space-y-1">
          {filteredNavItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-300 hover:bg-dark-800 hover:text-white'
                  )
                }
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            )
          })}
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-dark-800 hover:text-white transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Cerrar Sesión
        </button>
      </nav>
    </aside>
  )
}

