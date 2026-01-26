import { useState } from 'react'
import { Search, Plus, Edit, Trash2, User, Check, X } from 'lucide-react'
import { Button } from '@/components/atoms/Button/Button'
import { Input } from '@/components/atoms/Input/Input'
import { Badge } from '@/components/atoms/Badge/Badge'
import { DateRangePicker } from '@/components/molecules/DateRangePicker/DateRangePicker'

// Mock data basado en las capturas
const mockUsers = [
  {
    id: '1',
    nombre: 'Administrador',
    email: 'admin@collisionpro.com',
    rol: 'Administrador',
    sucursales: 'Todas',
    estado: 'Activo',
  },
  {
    id: '2',
    nombre: 'Asesor Quito Norte',
    email: 'asesor1@collisionpro.com',
    rol: 'Asesor',
    sucursales: 'Quito Norte',
    estado: 'Activo',
  },
  {
    id: '3',
    nombre: 'Asesor Guayaquil',
    email: 'asesor2@collisionpro.com',
    rol: 'Asesor',
    sucursales: 'Guayaquil',
    estado: 'Activo',
  },
]

const mockRoles = [
  {
    nombre: 'Administrador',
    descripcion: 'Acceso completo a todas las sucursales y módulos.',
    permisos: [
      { nombre: 'Ver todos los vehículos', permitido: true },
      { nombre: 'Gestionar informes por sucursal', permitido: true },
      { nombre: 'Administrar usuarios', permitido: true },
      { nombre: 'Ver análisis consolidado', permitido: true },
    ],
  },
  {
    nombre: 'Asesor',
    descripcion: 'Acceso limitado a su sucursal asignada.',
    permisos: [
      { nombre: 'Ver vehículos de su sucursal', permitido: true },
      { nombre: 'Crear proformas y órdenes', permitido: true },
      { nombre: 'Registrar gastos', permitido: true },
      { nombre: 'Ver otras sucursales', permitido: false },
    ],
  },
]

export const Users = () => {
  const [filters, setFilters] = useState({
    placa: '',
    cliente: '',
    seguro: '',
    proforma: '',
    estado: 'Todos los estados',
    fechaInicio: '',
    fechaFin: '',
  })

  const clearFilters = () => {
    setFilters({
      placa: '',
      cliente: '',
      seguro: '',
      proforma: '',
      estado: 'Todos los estados',
      fechaInicio: '',
      fechaFin: '',
    })
  }

  const getRoleBadgeColor = (rol: string) => {
    return rol === 'Administrador' ? 'success' : 'info'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Control de Acceso y Permisos</h1>
        <Button variant="primary" className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Usuario
        </Button>
      </div>

      {/* Filters */}
      <div className="card space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar por placa..."
              value={filters.placa}
              onChange={(e) => setFilters({ ...filters, placa: e.target.value })}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar por cliente..."
              value={filters.cliente}
              onChange={(e) => setFilters({ ...filters, cliente: e.target.value })}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar por seguro..."
              value={filters.seguro}
              onChange={(e) => setFilters({ ...filters, seguro: e.target.value })}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Número de proforma..."
              value={filters.proforma}
              onChange={(e) => setFilters({ ...filters, proforma: e.target.value })}
              className="pl-10"
            />
          </div>
          <select
            value={filters.estado}
            onChange={(e) => setFilters({ ...filters, estado: e.target.value })}
            className="rounded-lg border border-dark-600 bg-dark-800 px-4 py-2 text-gray-100 focus:border-primary-500 focus:outline-none"
          >
            <option>Todos los estados</option>
            <option>Activo</option>
            <option>Inactivo</option>
          </select>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <DateRangePicker
            startDate={filters.fechaInicio}
            endDate={filters.fechaFin}
            onStartDateChange={(date) => setFilters({ ...filters, fechaInicio: date })}
            onEndDateChange={(date) => setFilters({ ...filters, fechaFin: date })}
          />
        </div>
        <Button variant="primary" onClick={clearFilters}>
          Limpiar filtros
        </Button>
      </div>

      {/* Users Table */}
      <div className="card">
        <h2 className="mb-4 text-xl font-bold text-white">Usuarios del Sistema</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-700">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">NOMBRE</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">EMAIL</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">ROL</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                  SUCURSALES ASIGNADAS
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">ESTADO</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user) => (
                <tr key={user.id} className="border-b border-dark-700 hover:bg-dark-800">
                  <td className="px-4 py-3 text-white">{user.nombre}</td>
                  <td className="px-4 py-3 text-gray-300">{user.email}</td>
                  <td className="px-4 py-3">
                    <Badge variant={getRoleBadgeColor(user.rol) as any}>{user.rol}</Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-300">{user.sucursales}</td>
                  <td className="px-4 py-3">
                    <Badge variant="success">{user.estado}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="rounded-lg p-1.5 hover:bg-dark-700">
                        <Edit className="h-4 w-4 text-gray-400" />
                      </button>
                      <button className="rounded-lg p-1.5 hover:bg-dark-700">
                        <Trash2 className="h-4 w-4 text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Descriptions */}
      <div className="card">
        <h2 className="mb-4 text-xl font-bold text-white">Descripción de Roles</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {mockRoles.map((role) => (
            <div key={role.nombre} className="rounded-lg border border-dark-700 bg-dark-800 p-4">
              <div className="mb-3 flex items-center gap-2">
                <User className="h-5 w-5 text-primary-500" />
                <h3 className="text-lg font-semibold text-white">{role.nombre}</h3>
              </div>
              <p className="mb-4 text-sm text-gray-400">{role.descripcion}</p>
              <div className="space-y-2">
                {role.permisos.map((permiso, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    {permiso.permitido ? (
                      <Check className="h-4 w-4 text-green-400" />
                    ) : (
                      <X className="h-4 w-4 text-red-400" />
                    )}
                    <span className="text-sm text-gray-300">{permiso.nombre}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

