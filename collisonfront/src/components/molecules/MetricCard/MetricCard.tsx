import { LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatters'

export interface MetricCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  isCurrency?: boolean
  className?: string
}

export const MetricCard = ({
  title,
  value,
  icon: Icon,
  variant = 'default',
  isCurrency = false,
  className,
}: MetricCardProps) => {
  const variants = {
    default: 'bg-dark-800 border-dark-700',
    success: 'bg-green-500/10 border-green-500/30',
    warning: 'bg-yellow-500/10 border-yellow-500/30',
    error: 'bg-red-500/10 border-red-500/30',
    info: 'bg-blue-500/10 border-blue-500/30',
  }

  const iconColors = {
    default: 'text-primary-500',
    success: 'text-green-400',
    warning: 'text-yellow-400',
    error: 'text-red-400',
    info: 'text-blue-400',
  }

  const displayValue = isCurrency
    ? formatCurrency(typeof value === 'number' ? value : parseFloat(value))
    : value

  return (
    <div
      className={cn(
        'card card-hover flex items-center gap-4',
        variants[variant],
        className
      )}
    >
      <div className={cn('rounded-lg p-3', iconColors[variant])}>
        <Icon className="h-6 w-6" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-400">{title}</p>
        <p
          className={cn(
            'text-2xl font-bold',
            variant === 'success' && 'text-green-400',
            variant === 'warning' && 'text-yellow-400',
            variant === 'error' && 'text-red-400',
            variant === 'info' && 'text-blue-400',
            variant === 'default' && 'text-primary-500'
          )}
        >
          {displayValue}
        </p>
      </div>
    </div>
  )
}

