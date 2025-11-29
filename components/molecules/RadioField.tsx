'use client'

import Label from '@/components/atoms/Label'
import Radio from '@/components/atoms/Radio'

interface RadioOption {
  label: string
  value: string
}

interface RadioFieldProps {
  id?: string
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  options: RadioOption[]
  required?: boolean
  error?: boolean
  errorMessage?: string
}

export default function RadioField({
  id,
  label,
  name,
  value,
  onChange,
  options,
  required = false,
  error = false,
  errorMessage
}: RadioFieldProps) {
  return (
    <div className="mb-4">
      <Label required={required}>
        {label}
      </Label>
      <div className="space-y-2">
        {options.map((option) => (
          <Radio
            key={option.value}
            name={name}
            value={option.value}
            label={option.label}
            checked={value === option.value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
          />
        ))}
      </div>
      {error && errorMessage && (
        <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
      )}
    </div>
  )
}
