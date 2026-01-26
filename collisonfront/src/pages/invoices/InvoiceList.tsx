import { useState } from 'react'
import { Search, CheckSquare } from 'lucide-react'
import { Button } from '@/components/atoms/Button/Button'
import { Input } from '@/components/atoms/Input/Input'
import { Checkbox } from '@/components/atoms/Checkbox/Checkbox'
import { DateRangePicker } from '@/components/molecules/DateRangePicker/DateRangePicker'
import { formatCurrency } from '@/utils/formatters'

// Mock data basado en las capturas
const mockReadyVehicles = [
  {
    id: '1',
    placa: 'PBX-1234',
    cliente: 'Juan Pérez',
    seguro: 'Seguros Equinoccial',
    monto: 1100.0,
    orden: 'PRO-2024-001-A',
  },
  {
    id: '2',
    placa: 'PCH-9012',
    cliente: 'Carlos Mendoza',
    seguro: 'AIG Metropolitana',
    monto: 650.0,
    orden: 'PRO-2024-002-A',
  },
]

export const InvoiceList = () => {
  const [filters, setFilters] = useState({
    placa: '',
    cliente: '',
    seguro: '',
    proforma: '',
    estado: 'Todos los estados',
    fechaInicio: '',
    fechaFin: '',
  })

  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([])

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

  const toggleVehicle = (id: string) => {
    setSelectedVehicles((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    )
  }

  const totalSelected = mockReadyVehicles
    .filter((v) => selectedVehicles.includes(v.id))
    .reduce((sum, v) => sum + v.monto, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-white">Facturación</h1>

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
            <option>Borrador</option>
            <option>Emitida</option>
            <option>Anulada</option>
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

      {/* Ready Vehicles Section */}
      <div className="card">
        <h2 className="mb-4 text-xl font-bold text-white">Vehículos Listos para Facturar</h2>
        <div className="space-y-3">
          {mockReadyVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="flex items-center justify-between rounded-lg border border-dark-700 bg-dark-800 p-4"
            >
              <div className="flex items-center gap-4">
                <Checkbox
                  checked={selectedVehicles.includes(vehicle.id)}
                  onChange={() => toggleVehicle(vehicle.id)}
                />
                <div>
                  <p className="font-semibold text-primary-500">{vehicle.placa}</p>
                  <p className="text-sm text-gray-300">{vehicle.cliente}</p>
                  <p className="text-sm text-gray-400">{vehicle.seguro}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-white">{formatCurrency(vehicle.monto)}</p>
                <p className="text-sm text-gray-400">Orden: {vehicle.orden}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-dark-700 pt-4">
          <p className="text-gray-400">Total seleccionado:</p>
          <p className="text-xl font-bold text-primary-500">{formatCurrency(totalSelected)}</p>
        </div>
        <Button variant="success" className="mt-4 w-full" disabled={selectedVehicles.length === 0}>
          <CheckSquare className="mr-2 h-4 w-4" />
          Generar Factura Consolidada
        </Button>
      </div>

      {/* Invoice History */}
      <div className="card">
        <h2 className="mb-4 text-xl font-bold text-white">Historial de Facturas</h2>
        <div className="flex h-32 items-center justify-center">
          <p className="text-gray-400">No hay facturas registradas</p>
        </div>
      </div>
    </div>
  )
}

