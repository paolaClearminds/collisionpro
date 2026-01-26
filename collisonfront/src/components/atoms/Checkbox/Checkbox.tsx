import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          ref={ref}
          type="checkbox"
          className={cn(
            'h-4 w-4 rounded border-dark-600 bg-dark-800 text-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:ring-offset-0 transition-colors',
            className
          )}
          {...props}
        />
        {label && <span className="text-sm text-gray-300">{label}</span>}
      </label>
    )
  }
)

Checkbox.displayName = 'Checkbox'

