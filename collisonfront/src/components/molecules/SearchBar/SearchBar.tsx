import { Search } from 'lucide-react'
import { Input } from '@/components/atoms/Input/Input'
import { cn } from '@/utils/cn'

export interface SearchBarProps {
  placeholder?: string
  value: string
  onChange: (value: string) => void
  className?: string
}

export const SearchBar = ({
  placeholder = 'Buscar...',
  value,
  onChange,
  className,
}: SearchBarProps) => {
  return (
    <div className={cn('relative w-full', className)}>
      <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10"
      />
    </div>
  )
}

