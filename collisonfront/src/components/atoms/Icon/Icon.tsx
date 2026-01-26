import { LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface IconProps {
  icon: LucideIcon
  size?: number | string
  className?: string
  strokeWidth?: number
}

export const Icon = ({
  icon: IconComponent,
  size = 20,
  className,
  strokeWidth = 2,
}: IconProps) => {
  return (
    <IconComponent
      size={size}
      className={cn('text-current', className)}
      strokeWidth={strokeWidth}
    />
  )
}

