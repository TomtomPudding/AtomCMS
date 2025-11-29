'use client'

import Label from '@/components/atoms/Label'
import Input from '@/components/atoms/Input'

interface TextFieldProps {
  id?: string
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  placeholder?: string
  error?: boolean
  errorMessage?: string
}

export default function TextField({
  id,
  label,
  value,
  onChange,
  required = false,
  placeholder,
  error = false,
  errorMessage
}: TextFieldProps) {
  return (
    <div className="mb-4">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <Input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder || `${label}を入力してください`}
        error={error}
      />
      {error && errorMessage && (
        <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
      )}
    </div>
  )
}
