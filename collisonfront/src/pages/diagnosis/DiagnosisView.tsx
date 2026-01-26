import { useState } from 'react'
import { Search, TrendingUp, TrendingDown, DollarSign, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/atoms/Button/Button'
import { Input } from '@/components/atoms/Input/Input'
import { Badge } from '@/components/atoms/Badge/Badge'
import { MetricCard } from '@/components/molecules/MetricCard/MetricCard'
import { DateRangePicker } from '@/components/molecules/DateRangePicker/DateRangePicker'
import { formatCurrency } from '@/utils/formatters'

// Mock data basado en las capturas
const mockFinancialStatus = {
  ingresos_esperados: 1750.0,
  gastos_incurridos: 1080.0,
  utilidad_neta: 670.0,
}

const mockVehiclesByStage = {
  recepcion: 1,
  en_proforma: 1,
  esperando_seguro: 0,
  orden_generada: 0,
  en_reparacion: 1,
  control_calidad: 1,
  listo_entrega: 0,
  facturado: 0,
  entregado: 2,
}

const mockVehicleDetail = {
  placa: 'PBX-1234',
  cliente: 'Juan Pérez',
  vehiculo: 'Toyota Corolla 2022',
  cobrado: 1100.0,
  gastado: 535.0,
  utilidad: 565.0,
  margen: 51.36,
  rentable: true,
}

export const DiagnosisView = () => {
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
      <h1 className="text-3xl font-bold text-white">Diagnóstico de Gastos vs Ingresos</h1>

      {/* Financial Status */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="card border-green-500/30 bg-green-500/10">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-green-500/20 p-3">
              <TrendingUp className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Ingresos Esperados</p>
              <p className="text-2xl font-bold text-green-400">
                {formatCurrency(mockFinancialStatus.ingresos_esperados)}
              </p>
            </div>
          </div>
        </div>
        <div className="card border-red-500/30 bg-red-500/10">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-red-500/20 p-3">
              <TrendingDown className="h-6 w-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Gastos Incurridos</p>
              <p className="text-2xl font-bold text-red-400">
                {formatCurrency(mockFinancialStatus.gastos_incurridos)}
              </p>
            </div>
          </div>
        </div>
        <div className="card border-blue-500/30 bg-blue-500/10">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-blue-500/20 p-3">
              <DollarSign className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Utilidad Neta</p>
              <p className="text-2xl font-bold text-blue-400">
                {formatCurrency(mockFinancialStatus.utilidad_neta)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicles by Stage */}
      <div className="card">
        <h2 className="mb-4 text-xl font-bold text-white">Vehículos por Etapa</h2>
        <div className="grid grid-cols-3 gap-4 md:grid-cols-5 lg:grid-cols-9">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{mockVehiclesByStage.recepcion}</p>
            <p className="text-sm text-gray-400">Recepción</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{mockVehiclesByStage.en_proforma}</p>
            <p className="text-sm text-gray-400">En Proforma</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{mockVehiclesByStage.esperando_seguro}</p>
            <p className="text-sm text-gray-400">Esperando Seguro</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{mockVehiclesByStage.orden_generada}</p>
            <p className="text-sm text-gray-400">Orden Generada</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{mockVehiclesByStage.en_reparacion}</p>
            <p className="text-sm text-gray-400">En Reparación</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{mockVehiclesByStage.control_calidad}</p>
            <p className="text-sm text-gray-400">Control de Calidad</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{mockVehiclesByStage.listo_entrega}</p>
            <p className="text-sm text-gray-400">Listo para Entrega</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{mockVehiclesByStage.facturado}</p>
            <p className="text-sm text-gray-400">Facturado</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{mockVehiclesByStage.entregado}</p>
            <p className="text-sm text-gray-400">Entregado</p>
          </div>
        </div>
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
            <option>En Reparación</option>
            <option>Entregado</option>
            <option>Facturado</option>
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

      {/* Vehicle Detail */}
      <div className="card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Detalle por Vehículo</h2>
          <a href="#" className="text-sm text-primary-500 hover:text-primary-400">
            Análisis detallado por vehículo
          </a>
        </div>

        <div className="mb-6">
          <p className="text-lg font-semibold text-white">
            {mockVehicleDetail.placa} - {mockVehicleDetail.cliente}
          </p>
          <p className="text-gray-400">{mockVehicleDetail.vehiculo}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="card border-green-500/30 bg-green-500/10">
            <p className="mb-2 text-sm text-gray-400">COBRADO</p>
            <p className="text-2xl font-bold text-green-400">
              {formatCurrency(mockVehicleDetail.cobrado)}
            </p>
          </div>
          <div className="card border-red-500/30 bg-red-500/10">
            <p className="mb-2 text-sm text-gray-400">GASTADO</p>
            <p className="text-2xl font-bold text-red-400">
              {formatCurrency(mockVehicleDetail.gastado)}
            </p>
          </div>
          <div className="card border-blue-500/30 bg-blue-500/10">
            <p className="mb-2 text-sm text-gray-400">UTILIDAD</p>
            <p className="text-2xl font-bold text-blue-400">
              {formatCurrency(mockVehicleDetail.utilidad)}
            </p>
          </div>
          <div className="card border-primary-500/30 bg-primary-500/10">
            <p className="mb-2 text-sm text-gray-400">MARGEN</p>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-bold text-primary-400">
                {mockVehicleDetail.margen.toFixed(2)}%
              </p>
              {mockVehicleDetail.rentable && (
                <Badge variant="success" className="text-xs">
                  Rentable
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="mb-4 text-lg font-semibold text-white">Detalle de Gastos</h3>
          <p className="text-gray-400">Los detalles de gastos se mostrarán aquí...</p>
        </div>
      </div>
    </div>
  )
}

