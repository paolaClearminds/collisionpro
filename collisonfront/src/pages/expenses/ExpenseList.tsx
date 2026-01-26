import { useState } from 'react'
import { Search, Download, FileText } from 'lucide-react'
import { Button } from '@/components/atoms/Button/Button'
import { Input } from '@/components/atoms/Input/Input'
import { Badge } from '@/components/atoms/Badge/Badge'
import { DateRangePicker } from '@/components/molecules/DateRangePicker/DateRangePicker'
import { formatCurrency, formatDate } from '@/utils/formatters'

// Mock data basado en las capturas
const mockExpenses = [
  {
    id: '1',
    orden: 'OC-001',
    placa: 'PBX-1234',
    concepto: 'Pintura automotriz blanca',
    tipo: 'Material',
    proveedor: 'Pinturas Express',
    fecha: '2024-01-19',
    monto: 85.0,
  },
  {
    id: '2',
    orden: 'OC-002',
    placa: 'PBX-1234',
    concepto: 'Pago trabajador - enderezada',
    tipo: 'Mano de Obra',
    proveedor: 'Carlos Mendoza',
    fecha: '2024-01-19',
    monto: 120.0,
  },
  {
    id: '3',
    orden: 'OC-003',
    placa: 'PBX-1234',
    concepto: 'Parachoque genérico',
    tipo: 'Repuesto',
    proveedor: 'Repuestos del Valle',
    fecha: '2024-01-20',
    monto: 180.0,
  },
  {
    id: '4',
    orden: 'OC-004',
    placa: 'PCH-9012',
    concepto: 'Bumper trasero genérico',
    tipo: 'Repuesto',
    proveedor: 'AutoRepuestos Quito',
    fecha: '2024-01-13',
    monto: 150.0,
  },
  {
    id: '5',
    orden: 'OC-005',
    placa: 'PCH-9012',
    concepto: 'Pago pintura',
    tipo: 'Mano de Obra',
    proveedor: 'Miguel Torres',
    fecha: '2024-01-14',
    monto: 80.0,
  },
  {
    id: '6',
    orden: 'OC-006',
    placa: 'PBX-1234',
    concepto: 'Servicio de grúa - TFT',
    tipo: 'TFT',
    proveedor: 'Grúas Rápidas',
    fecha: '2024-01-21',
    monto: 150.0,
  },
  {
    id: '7',
    orden: 'OC-007',
    placa: 'GYE-9999',
    concepto: 'Pintura lateral',
    tipo: 'Material',
    proveedor: 'Pinturas del Sur',
    fecha: '2024-01-22',
    monto: 95.0,
  },
  {
    id: '8',
    orden: 'OC-008',
    placa: 'QN-5555',
    concepto: 'Guardafango genérico',
    tipo: 'Repuesto',
    proveedor: 'Repuestos del Norte',
    fecha: '2024-01-24',
    monto: 220.0,
  },
]

const getTypeColor = (tipo: string) => {
  switch (tipo) {
    case 'Material':
      return 'bg-purple-500/20 text-purple-400 border-purple-500/30'
    case 'Mano de Obra':
      return 'bg-teal-500/20 text-teal-400 border-teal-500/30'
    case 'Repuesto':
      return 'bg-primary-500/20 text-primary-400 border-primary-500/30'
    case 'TFT':
      return 'bg-pink-500/20 text-pink-400 border-pink-500/30'
    default:
      return 'bg-dark-700 text-gray-300'
  }
}

export const ExpenseList = () => {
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
      <h1 className="text-3xl font-bold text-white">Gastos y Órdenes de Compra</h1>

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
            <option>Pendiente</option>
            <option>Pagado</option>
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
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">ORDEN</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">PLACA</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">CONCEPTO</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">TIPO</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                PROVEEDOR/TRABAJADOR
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">FECHA</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">MONTO</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {mockExpenses.map((expense) => (
              <tr key={expense.id} className="border-b border-dark-700 hover:bg-dark-800">
                <td className="px-4 py-3 text-white">{expense.orden}</td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-primary-500">{expense.placa}</span>
                </td>
                <td className="px-4 py-3 text-gray-300">{expense.concepto}</td>
                <td className="px-4 py-3">
                  <Badge className={getTypeColor(expense.tipo)}>{expense.tipo}</Badge>
                </td>
                <td className="px-4 py-3 text-gray-300">{expense.proveedor}</td>
                <td className="px-4 py-3 text-gray-300">{formatDate(expense.fecha)}</td>
                <td className="px-4 py-3 font-semibold text-red-400">
                  {formatCurrency(expense.monto)}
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

