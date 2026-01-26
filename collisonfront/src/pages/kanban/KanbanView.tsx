import { useState } from 'react'
import { Search, Car, FileText, Wrench, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/atoms/Button/Button'
import { Input } from '@/components/atoms/Input/Input'
import { Badge } from '@/components/atoms/Badge/Badge'
import { DateRangePicker } from '@/components/molecules/DateRangePicker/DateRangePicker'
import { formatCurrency } from '@/utils/formatters'

// Mock data basado en las capturas
const mockKanbanStages = [
  {
    id: '1',
    nombre: 'Recepción',
    icon: Car,
    count: 1,
    vehicles: [
      {
        id: '5',
        placa: 'QN-5555',
        marca: 'Hyundai Elantra',
        cliente: 'María González',
        estado: 'Recepción',
      },
    ],
  },
  {
    id: '2',
    nombre: 'En Proforma',
    icon: FileText,
    count: 1,
    vehicles: [
      {
        id: '2',
        placa: 'GYE-5678',
        marca: 'Chevrolet Sail',
        cliente: 'Ana Rodríguez',
        estado: 'En Proforma',
      },
    ],
  },
  {
    id: '3',
    nombre: 'Esperando Seguro',
    icon: FileText,
    count: 0,
    vehicles: [],
  },
  {
    id: '4',
    nombre: 'Orden Generada',
    icon: CheckCircle2,
    count: 0,
    vehicles: [],
  },
  {
    id: '5',
    nombre: 'En Reparación',
    icon: Wrench,
    count: 1,
    vehicles: [
      {
        id: '1',
        placa: 'PBX-1234',
        marca: 'Toyota Corolla',
        cliente: 'Juan Pérez',
        estado: 'En Reparación',
        balance: 565.0,
      },
    ],
  },
  {
    id: '6',
    nombre: 'Control de Calidad',
    icon: CheckCircle2,
    count: 1,
    vehicles: [
      {
        id: '4',
        placa: 'GYE-9999',
        marca: 'Nissan Versa',
        cliente: 'Roberto Sánchez',
        estado: 'Control de Calidad',
      },
    ],
  },
]

export const KanbanView = () => {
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
      <div>
        <h1 className="text-3xl font-bold text-white">Flujo de Trabajo</h1>
        <p className="mt-2 text-gray-400">Pizarrón de seguimiento de vehículos</p>
      </div>

      {/* Filters */}
      <div className="card space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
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
            <option>Recepción</option>
            <option>En Proforma</option>
            <option>En Reparación</option>
            <option>Control de Calidad</option>
            <option>Entregado</option>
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

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {mockKanbanStages.map((stage) => {
          const Icon = stage.icon
          return (
            <div
              key={stage.id}
              className="flex min-w-[280px] flex-col rounded-lg border border-dark-700 bg-dark-800"
            >
              {/* Stage Header */}
              <div className="flex items-center justify-between border-b border-dark-700 p-4">
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-gray-400" />
                  <h3 className="font-semibold text-white">{stage.nombre}</h3>
                </div>
                <Badge variant="default">{stage.count}</Badge>
              </div>

              {/* Stage Cards */}
              <div className="flex-1 space-y-2 p-4">
                {stage.vehicles.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    className="cursor-pointer rounded-lg border border-dark-700 bg-dark-900 p-3 hover:border-primary-500 transition-colors"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <Badge variant="primary" className="text-xs">
                        {vehicle.placa.split('-')[0]}
                      </Badge>
                      <span className="text-sm font-semibold text-white">{vehicle.placa}</span>
                    </div>
                    <p className="mb-1 text-sm font-medium text-gray-300">
                      {vehicle.marca}
                    </p>
                    <p className="mb-2 text-xs text-gray-400">{vehicle.cliente}</p>
                    {vehicle.balance !== undefined && (
                      <p className="text-xs font-semibold text-green-400">
                        Balance: {formatCurrency(vehicle.balance)}
                      </p>
                    )}
                    <Badge variant="default" className="mt-2 text-xs">
                      {vehicle.estado}
                    </Badge>
                  </div>
                ))}
                {stage.vehicles.length === 0 && (
                  <div className="flex h-20 items-center justify-center rounded-lg border-2 border-dashed border-dark-700">
                    <p className="text-sm text-gray-500">Sin vehículos</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

