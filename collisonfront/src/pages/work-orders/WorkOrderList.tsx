import { useState } from 'react'
import { Search, Download, FileText } from 'lucide-react'
import { Button } from '@/components/atoms/Button/Button'
import { Input } from '@/components/atoms/Input/Input'
import { Badge } from '@/components/atoms/Badge/Badge'
import { StatusBadge } from '@/components/molecules/StatusBadge/StatusBadge'
import { DateRangePicker } from '@/components/molecules/DateRangePicker/DateRangePicker'
import { formatCurrency, formatDate } from '@/utils/formatters'

// Mock data basado en las capturas
const mockWorkOrders = [
  {
    id: '1',
    numero: 'PRO-2024-001-A',
    placa: 'PBX-1234',
    fecha: '2024-01-18',
    creado_por: 'Carlos López',
    proforma_original: 'PRO-2024-001',
    estado: 'Orden Generada',
    total_original: 1280.0,
    total_aprobado: 1100.0,
    diferencia: -180.0,
  },
  {
    id: '2',
    numero: 'PRO-2024-002-A',
    placa: 'PCH-9012',
    fecha: '2024-01-12',
    creado_por: 'Ana Rodríguez',
    proforma_original: 'PRO-2024-002',
    estado: 'Orden Generada',
    total_original: 725.0,
    total_aprobado: 650.0,
    diferencia: -75.0,
  },
]

export const WorkOrderList = () => {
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Órdenes de Trabajo</h1>
        <p className="text-sm text-gray-400">Proformas aprobadas por el seguro</p>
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
            <option>Orden Generada</option>
            <option>En Proceso</option>
            <option>Completada</option>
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

      {/* Table */}
      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-700">
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">NÚMERO</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">PLACA</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">FECHA</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                CREADO POR
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                PROFORMA ORIGINAL
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">ESTADO</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                TOTAL ORIGINAL
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                TOTAL APROBADO
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                DIFERENCIA
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {mockWorkOrders.map((order) => (
              <tr key={order.id} className="border-b border-dark-700 hover:bg-dark-800">
                <td className="px-4 py-3 text-white">{order.numero}</td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-primary-500">{order.placa}</span>
                </td>
                <td className="px-4 py-3 text-gray-300">{formatDate(order.fecha)}</td>
                <td className="px-4 py-3 text-gray-300">{order.creado_por}</td>
                <td className="px-4 py-3 text-gray-300">{order.proforma_original}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={order.estado} type="work_order" />
                </td>
                <td className="px-4 py-3 text-gray-300">
                  {formatCurrency(order.total_original)}
                </td>
                <td className="px-4 py-3 font-semibold text-green-400">
                  {formatCurrency(order.total_aprobado)}
                </td>
                <td className="px-4 py-3 font-semibold text-red-400">
                  {formatCurrency(order.diferencia)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button className="rounded-lg p-1.5 hover:bg-dark-700">
                      <Download className="h-4 w-4 text-gray-400" />
                    </button>
                    <button className="rounded-lg p-1.5 hover:bg-dark-700">
                      <FileText className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

