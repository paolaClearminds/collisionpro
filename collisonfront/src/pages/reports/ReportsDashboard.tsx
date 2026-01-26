import { useState } from 'react'
import { Search, Download, CheckCircle2, TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import { Button } from '@/components/atoms/Button/Button'
import { Input } from '@/components/atoms/Input/Input'
import { MetricCard } from '@/components/molecules/MetricCard/MetricCard'
import { DateRangePicker } from '@/components/molecules/DateRangePicker/DateRangePicker'
import { formatCurrency } from '@/utils/formatters'

// Mock data basado en las capturas
const mockBranchReports = [
  {
    sucursal: 'Quito Norte',
    vehiculos: [
      {
        placa: 'PBX-1234',
        cliente: 'Juan Pérez',
        seguro_broker: 'Broker ABC',
        mano_obra_vendida: 120.0,
        repuestos_vendidos: 180.0,
        tft_vendido: 150.0,
        utilidad: 565.0,
      },
      {
        placa: 'QN-5555',
        cliente: 'María González',
        seguro_broker: 'Broker Alliance',
        mano_obra_vendida: 0.0,
        repuestos_vendidos: 220.0,
        tft_vendido: 0.0,
        utilidad: -220.0,
      },
    ],
    total_reparados: 0,
    total_ingresos: 1100.0,
    total_gastos: 755.0,
    utilidad: 345.0,
  },
  {
    sucursal: 'Quito Sur',
    vehiculos: [
      {
        placa: 'PCH-9012',
        cliente: 'Carlos Mendoza',
        seguro_broker: 'Broker XYZ',
        mano_obra_vendida: 80.0,
        repuestos_vendidos: 150.0,
        tft_vendido: 0.0,
        utilidad: 420.0,
      },
      {
        placa: 'QS-7777',
        cliente: 'Pedro Vásquez',
        seguro_broker: 'Broker ABC',
        mano_obra_vendida: 0.0,
        repuestos_vendidos: 0.0,
        tft_vendido: 0.0,
        utilidad: 0.0,
      },
    ],
    total_reparados: 0,
    total_ingresos: 650.0,
    total_gastos: 230.0,
    utilidad: 420.0,
  },
]

export const ReportsDashboard = () => {
  const [filters, setFilters] = useState({
    placa: '',
    cliente: '',
    sucursal: '',
    estado: 'Todos los estados',
    fechaInicio: '',
    fechaFin: '',
  })

  const clearFilters = () => {
    setFilters({
      placa: '',
      cliente: '',
      sucursal: '',
      estado: 'Todos los estados',
      fechaInicio: '',
      fechaFin: '',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Informes de Ventas por Sucursal</h1>
        <Button variant="primary" className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Descargar Todos
        </Button>
      </div>

      {/* Filters */}
      <div className="card space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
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
              placeholder="Buscar por sucursal..."
              value={filters.sucursal}
              onChange={(e) => setFilters({ ...filters, sucursal: e.target.value })}
              className="pl-10"
            />
          </div>
          <select
            value={filters.estado}
            onChange={(e) => setFilters({ ...filters, estado: e.target.value })}
            className="rounded-lg border border-dark-600 bg-dark-800 px-4 py-2 text-gray-100 focus:border-primary-500 focus:outline-none"
          >
            <option>Todos los estados</option>
            <option>Entregado</option>
            <option>En Reparación</option>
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

      {/* Reports by Branch */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white">Detalle por Sucursal - 1/2026</h2>

        {mockBranchReports.map((report) => (
          <div key={report.sucursal} className="card space-y-4">
            <h3 className="text-lg font-bold text-white">{report.sucursal}</h3>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-dark-700">
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                      PLACA
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                      CLIENTE
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                      SEGURO / BRÓKER
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                      M.O. VENDIDA
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                      REPUESTOS
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">TFT</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                      UTILIDAD
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                      ACCIONES
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {report.vehiculos.map((vehiculo, idx) => (
                    <tr key={idx} className="border-b border-dark-700 hover:bg-dark-800">
                      <td className="px-4 py-3 font-semibold text-primary-500">
                        {vehiculo.placa}
                      </td>
                      <td className="px-4 py-3 text-gray-300">{vehiculo.cliente}</td>
                      <td className="px-4 py-3 text-gray-300">{vehiculo.seguro_broker}</td>
                      <td className="px-4 py-3 text-gray-300">
                        {formatCurrency(vehiculo.mano_obra_vendida)}
                      </td>
                      <td className="px-4 py-3 text-gray-300">
                        {formatCurrency(vehiculo.repuestos_vendidos)}
                      </td>
                      <td className="px-4 py-3 text-gray-300">
                        {formatCurrency(vehiculo.tft_vendido)}
                      </td>
                      <td
                        className={`px-4 py-3 font-semibold ${
                          vehiculo.utilidad >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}
                      >
                        {formatCurrency(vehiculo.utilidad)}
                      </td>
                      <td className="px-4 py-3">
                        <button className="rounded-lg p-1.5 hover:bg-dark-700">
                          <Download className="h-4 w-4 text-gray-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              <MetricCard
                title="Reparados"
                value={report.total_reparados}
                icon={CheckCircle2}
                variant="success"
              />
              <MetricCard
                title="Ingresos"
                value={report.total_ingresos}
                icon={TrendingUp}
                variant="success"
                isCurrency
              />
              <MetricCard
                title="Gastos"
                value={report.total_gastos}
                icon={TrendingDown}
                variant="error"
                isCurrency
              />
              <MetricCard
                title="Utilidad"
                value={report.utilidad}
                icon={DollarSign}
                variant="success"
                isCurrency
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

