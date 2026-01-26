import { AnchorHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'default' | 'primary' | 'underline'
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const variants = {
      default: 'text-gray-300 hover:text-white transition-colors',
      primary: 'text-primary-500 hover:text-primary-400 transition-colors',
      underline: 'text-primary-500 hover:text-primary-400 underline transition-colors',
    }

    return (
      <a
        ref={ref}
        className={cn(variants[variant], className)}
        {...props}
      >
        {children}
      </a>
    )
  }
)

Link.displayName = 'Link'

