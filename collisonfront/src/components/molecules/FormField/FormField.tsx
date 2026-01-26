import { UseFormReturn, FieldValues, Path } from 'react-hook-form'
import { Input } from '@/components/atoms/Input/Input'
import { Label } from '@/components/atoms/Label/Label'
import { TextArea } from '@/components/atoms/TextArea/TextArea'
import { Select } from '@/components/atoms/Select/Select'
import { cn } from '@/utils/cn'

export interface FormFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>
  name: Path<T>
  label?: string
  type?: 'text' | 'email' | 'password' | 'number' | 'date' | 'tel'
  placeholder?: string
  options?: { value: string; label: string }[]
  textarea?: boolean
  rows?: number
  className?: string
  required?: boolean
}

export function FormField<T extends FieldValues>({
  form,
  name,
  label,
  type = 'text',
  placeholder,
  options,
  textarea = false,
  rows = 4,
  className,
  required,
}: FormFieldProps<T>) {
  const {
    register,
    formState: { errors },
  } = form

  const error = errors[name]?.message as string | undefined

  if (textarea) {
    return (
      <div className={cn('w-full', className)}>
        <TextArea
          {...register(name)}
          label={label}
          placeholder={placeholder}
          error={error}
          rows={rows}
          required={required}
        />
      </div>
    )
  }

  if (options) {
    return (
      <div className={cn('w-full', className)}>
        <Select
          {...register(name)}
          label={label}
          options={options}
          error={error}
          required={required}
        />
      </div>
    )
  }

  return (
    <div className={cn('w-full', className)}>
      <Input
        {...register(name)}
        type={type}
        label={label}
        placeholder={placeholder}
        error={error}
        required={required}
      />
    </div>
  )
}

