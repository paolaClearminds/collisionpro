import { Badge } from '@/components/atoms/Badge/Badge'
import { VEHICLE_STATUS, PROFORMA_STATUS, WORK_ORDER_STATUS, INVOICE_STATUS, EXPENSE_STATUS } from '@/utils/constants'

export type StatusType = 'vehicle' | 'proforma' | 'work_order' | 'invoice' | 'expense'

export interface StatusBadgeProps {
  status: string
  type: StatusType
}

const getStatusVariant = (status: string, type: StatusType): 'default' | 'success' | 'warning' | 'error' | 'info' => {
  const statusMap: Record<string, 'default' | 'success' | 'warning' | 'error' | 'info'> = {
    // Vehicle statuses
    'Entregado': 'success',
    'En Reparación': 'warning',
    'Control de Calidad': 'info',
    'Recepción': 'default',
    'En Proforma': 'info',
    'Esperando Seguro': 'warning',
    'Orden Generada': 'success',
    
    // Proforma statuses
    'Aprobada': 'success',
    'Rechazada': 'error',
    'Enviado a Seguro': 'info',
    'Procesado por Seguro': 'info',
    'Pendiente': 'warning',
    'Borrador': 'default',
    
    // Work order statuses
    'Completada': 'success',
    'En Proceso': 'warning',
    'Orden Generada': 'success',
    
    // Invoice statuses
    'Emitida': 'success',
    'Anulada': 'error',
    
    // Expense statuses
    'Pagado': 'success',
    'Pendiente': 'warning',
  }

  return statusMap[status] || 'default'
}

export const StatusBadge = ({ status, type }: StatusBadgeProps) => {
  const variant = getStatusVariant(status, type)
  
  return <Badge variant={variant}>{status}</Badge>
}

