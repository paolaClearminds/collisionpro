import { useQuery } from '@tanstack/react-query'
import { DashboardMetrics } from '@/components/molecules/MetricCard/DashboardMetrics'
import { Car, Building } from 'lucide-react'
import { MetricCard } from '@/components/molecules/MetricCard/MetricCard'
import { formatCurrency } from '@/utils/formatters'
import { Badge } from '@/components/atoms/Badge/Badge'
import { BRANCHES } from '@/utils/constants'

// Mock data - replace with actual API calls
const mockDashboardData = {
  totalVehicles: 6,
  inRepair: 0,
  approvedIncome: 1750.0,
  totalExpenses: 1080.0,
  branches: [
    { name: 'Quito Norte', vehicles: 2, inRepair: 0 },
    { name: 'Quito Sur', vehicles: 2, inRepair: 0 },
    { name: 'Guayaquil', vehicles: 2, inRepair: 0 },
  ],
  recentVehicles: [
    {
      placa: 'QS-7777',
      marca: 'Mazda 3',
      cliente: 'Pedro Vásquez',
      estado: 'Entregado',
      sucursal: 'Quito Sur',
    },
    {
      placa: 'QN-5555',
      marca: 'Hyundai Elantra',
      cliente: 'María González',
      estado: 'Recepción',
      sucursal: 'Quito Norte',
    },
    {
      placa: 'GYE-9999',
      marca: 'Nissan Versa',
      cliente: 'Roberto Sánchez',
      estado: 'Control de Calidad',
      sucursal: 'Guayaquil',
    },
    {
      placa: 'PCH-9012',
      marca: 'Kia Rio',
      cliente: 'Carlos Mendoza',
      estado: 'Entregado',
      sucursal: 'Quito Sur',
    },
    {
      placa: 'GYE-5678',
      marca: 'Chevrolet Sail',
      cliente: 'Ana Rodríguez',
      estado: 'En Proforma',
      sucursal: 'Guayaquil',
    },
  ],
}

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-gray-400">Todas las sucursales</p>
      </div>

      {/* Summary Cards */}
      <DashboardMetrics
        totalVehicles={mockDashboardData.totalVehicles}
        inRepair={mockDashboardData.inRepair}
        approvedIncome={mockDashboardData.approvedIncome}
        totalExpenses={mockDashboardData.totalExpenses}
      />

      {/* Branch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mockDashboardData.branches.map((branch) => (
          <div
            key={branch.name}
            className="card card-hover flex items-center gap-4"
          >
            <div className="rounded-lg bg-primary-500/20 p-3">
              <Building className="h-6 w-6 text-primary-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-300">{branch.name}</p>
              <div className="mt-2 space-y-1">
                <p className="text-sm text-gray-400">
                  Vehículos: <span className="text-white">{branch.vehicles}</span>
                </p>
                <p className="text-sm text-gray-400">
                  En reparación:{' '}
                  <span className="text-primary-500">{branch.inRepair}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Vehicles */}
      <div className="card">
        <h2 className="mb-4 text-xl font-bold text-white">
          Últimos Vehículos Ingresados
        </h2>
        <div className="space-y-3">
          {mockDashboardData.recentVehicles.map((vehicle, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border border-dark-700 bg-dark-800 p-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500/20">
                  <span className="text-sm font-bold text-primary-400">
                    {vehicle.placa.split('-')[0]}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-white">{vehicle.placa}</p>
                  <p className="text-sm text-gray-400">
                    {vehicle.marca} - {vehicle.cliente}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="default">{vehicle.estado}</Badge>
                <span className="text-sm text-gray-400">{vehicle.sucursal}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

