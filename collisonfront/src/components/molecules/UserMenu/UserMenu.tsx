import { useState } from 'react'
import { ChevronDown, LogOut, User } from 'lucide-react'
import { Avatar } from '@/components/atoms/Avatar/Avatar'
import { Button } from '@/components/atoms/Button/Button'
import { cn } from '@/utils/cn'
import { User as UserType } from '@/types'

export interface UserMenuProps {
  user: UserType
  onLogout: () => void
  className?: string
}

export const UserMenu = ({ user, onLogout, className }: UserMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-dark-800 transition-colors"
      >
        <Avatar name={user.nombre_completo} size="sm" src={user.avatar_url} />
        <div className="text-left">
          <p className="text-sm font-medium text-gray-100">{user.nombre_completo}</p>
          <p className="text-xs text-gray-400">{user.rol}</p>
        </div>
        <ChevronDown className="h-4 w-4 text-gray-400" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-48 rounded-lg bg-dark-800 border border-dark-700 shadow-lg z-20">
            <div className="p-2">
              <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-dark-700 text-left text-sm text-gray-300">
                <User className="h-4 w-4" />
                Mi Perfil
              </button>
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-dark-700 text-left text-sm text-red-400"
              >
                <LogOut className="h-4 w-4" />
                Cerrar Sesión
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

