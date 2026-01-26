import { User } from '@/types'

export type Permission = 
  | 'vehicles.view'
  | 'vehicles.create'
  | 'vehicles.edit'
  | 'vehicles.delete'
  | 'proformas.view'
  | 'proformas.create'
  | 'proformas.edit'
  | 'proformas.delete'
  | 'work_orders.view'
  | 'work_orders.create'
  | 'work_orders.edit'
  | 'expenses.view'
  | 'expenses.create'
  | 'expenses.edit'
  | 'invoices.view'
  | 'invoices.create'
  | 'invoices.edit'
  | 'reports.view'
  | 'users.view'
  | 'users.create'
  | 'users.edit'
  | 'users.delete'
  | 'branches.view_all'

export type PermissionMatrix = Record<Permission, boolean>

export const hasPermission = (user: User, permission: Permission): boolean => {
  if (user.rol === 'Administrador') {
    return true
  }

  if (!user.rol || !user.matriz_permisos) {
    return false
  }

  return user.matriz_permisos[permission] === true
}

export const canEditProforma = (user: User): boolean => {
  return hasPermission(user, 'proformas.edit')
}

export const canViewInvoices = (user: User): boolean => {
  return hasPermission(user, 'invoices.view')
}

export const canViewAllBranches = (user: User): boolean => {
  return hasPermission(user, 'branches.view_all') || user.rol === 'Administrador'
}

export const canManageUsers = (user: User): boolean => {
  return hasPermission(user, 'users.edit') || user.rol === 'Administrador'
}

