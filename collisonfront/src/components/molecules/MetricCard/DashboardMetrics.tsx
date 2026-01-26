import { Car, Wrench, DollarSign, TrendingUp, TrendingDown } from 'lucide-react'
import { MetricCard } from '@/components/molecules/MetricCard/MetricCard'
import { formatCurrency } from '@/utils/formatters'

export interface DashboardMetricsProps {
  totalVehicles: number
  inRepair: number
  approvedIncome: number
  totalExpenses: number
}

export const DashboardMetrics = ({
  totalVehicles,
  inRepair,
  approvedIncome,
  totalExpenses,
}: DashboardMetricsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Total Vehículos"
        value={totalVehicles}
        icon={Car}
        variant="info"
      />
      <MetricCard
        title="En Reparación"
        value={inRepair}
        icon={Wrench}
        variant="warning"
      />
      <MetricCard
        title="Ingresos Aprobados"
        value={approvedIncome}
        icon={TrendingUp}
        variant="success"
        isCurrency
      />
      <MetricCard
        title="Gastos Totales"
        value={totalExpenses}
        icon={TrendingDown}
        variant="error"
        isCurrency
      />
    </div>
  )
}

