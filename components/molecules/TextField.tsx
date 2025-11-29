'use client'

import Label from '@/components/atoms/Label'
import Input from '@/components/atoms/Input'

interface TextFieldProps {
  id?: string
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  error?: boolean
  errorMessage?: string
}

export default function TextField({
  id,
  label,
  value,
  onChange,
  required = false,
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
        placeholder={label || "テキストを入力"}
        error={error}
      />
      {error && errorMessage && (
        <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
      )}
    </div>
  )
}
