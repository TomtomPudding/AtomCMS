'use client'

import Label from '@/components/atoms/Label'
import Select from '@/components/atoms/Select'

interface SelectOption {
  label: string
  value: string
}

interface SelectFieldProps {
  id?: string
  label: string
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  required?: boolean
  placeholder?: string
  error?: boolean
  errorMessage?: string
}

export default function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  required = false,
  placeholder = '選択してください',
  error = false,
  errorMessage
}: SelectFieldProps) {
  return (
    <div className="mb-4">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <Select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        error={error}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
      {error && errorMessage && (
        <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
      )}
    </div>
  )
}
